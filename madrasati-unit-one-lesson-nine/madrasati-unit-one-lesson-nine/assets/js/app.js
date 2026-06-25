(function () {
  "use strict";

  const STORAGE_KEY = "madrasati-unit-one-lesson-nine-v1";
  const activities = window.SOURCE_ACTIVITIES || [];
  const meta = window.SOURCE_METADATA || {};
  const root = document.getElementById("app");

  const defaultState = () => ({
    version: 1,
    view: "home",
    started: false,
    submitted: false,
    current: 0,
    theme: "light",
    student: { name: "", school: "", branch: "علمي" },
    answers: {},
    submittedAt: ""
  });

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.version === 1) {
        return {
          ...defaultState(),
          ...saved,
          view: "home",
          student: { ...defaultState().student, ...(saved.student || {}) },
          answers: saved.answers || {}
        };
      }
    } catch (error) {
      console.warn("Could not restore saved state.", error);
    }
    return defaultState();
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[–—]/g, "-")
      .replace(/[.,!?;:]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function allItems() {
    return activities.flatMap((activity) => activity.items.map((item) => ({ activity, item })));
  }

  function currentActivity() {
    return activities[state.current] || activities[0];
  }

  function itemAnswer(item) {
    return state.answers[item.id] || "";
  }

  function isAnswered(item) {
    return normalize(itemAnswer(item)).length > 0;
  }

  function isCorrect(item) {
    const candidate = normalize(itemAnswer(item));
    if (!candidate) return false;
    const acceptable = [item.answer].concat(item.aliases || []).map(normalize);
    return acceptable.includes(candidate);
  }

  function activityAnsweredCount(activity) {
    return activity.items.filter(isAnswered).length;
  }

  function activityComplete(activity) {
    return activityAnsweredCount(activity) === activity.items.length;
  }

  function totalAnswered() {
    return allItems().filter(({ item }) => isAnswered(item)).length;
  }

  function progressPercent() {
    const total = allItems().length;
    return total ? Math.round((totalAnswered() / total) * 100) : 0;
  }

  function gradeFor(score) {
    if (score < 50) return "Fail";
    if (score < 60) return "Acceptable";
    if (score < 70) return "Average";
    if (score < 80) return "Good";
    if (score < 90) return "Very Good";
    return "Excellent";
  }

  function computeResults() {
    let score = 0;
    let max = 0;
    const results = activities.map((activity) => ({
      activity,
      items: activity.items.map((item) => {
        max += item.marks;
        const correct = isCorrect(item);
        const earned = correct ? item.marks : 0;
        score += earned;
        return { item, correct, earned };
      })
    }));
    score = Number(score.toFixed(2));
    max = Number(max.toFixed(2));
    return { score, max, percentage: max ? Number(((score / max) * 100).toFixed(2)) : 0, results };
  }

  function sourcePill(activity) {
    return `<span class="source-pill">${escapeHtml(activity.sourceLabel)}</span>`;
  }

  function renderHeader() {
    return `
      <header class="topbar">
        <button class="brand" type="button" data-action="home" aria-label="العودة إلى الرئيسية">
          <span class="brand-mark">م</span>
          <span class="brand-copy"><b>منصة مدرسي</b><small>Unit One · Lesson 9</small></span>
        </button>
        <div class="topbar-actions">
          ${state.started && !state.submitted ? `<button type="button" class="compact-progress" data-action="review" aria-label="مراجعة الإجابات"><span>التقدم</span><bdi dir="ltr">${progressPercent()}%</bdi></button>` : ""}
          <button type="button" class="theme-button" data-action="theme" aria-label="تبديل المظهر"><span>${state.theme === "dark" ? "☀" : "◐"}</span><span>${state.theme === "dark" ? "Light" : "Dark"}</span></button>
        </div>
      </header>
    `;
  }

  function renderHome() {
    const hasAttempt = state.started && !state.submitted && totalAnswered() > 0;
    root.innerHTML = `
      ${renderHeader()}
      <main class="home-shell">
        <section class="hero-card">
          <div class="hero-pattern hero-pattern-one"></div>
          <div class="hero-pattern hero-pattern-two"></div>
          <div class="hero-content">
            <div class="hero-eyebrow">${escapeHtml(meta.unit || "Unit One")} · ${escapeHtml(meta.lesson || "Lesson 9")}</div>
            <h1>الدرس التاسع</h1>
            <p>تطبيق تفاعلي مبني على الأنشطة الظاهرة في ملف الدرس فقط.</p>
            <div class="hero-metrics">
              <div><span>الأنشطة</span><bdi dir="ltr">${activities.length}</bdi></div>
              <div><span>الإجابات</span><bdi dir="ltr">${allItems().length}</bdi></div>
              <div><span>الدرجة</span><bdi dir="ltr">100.00</bdi></div>
            </div>
          </div>
          <div class="hero-side">
            <div class="lesson-badge">L9</div>
            <span>Academic Practice</span>
          </div>
        </section>

        <section class="start-card">
          <div class="start-card-head">
            <div>
              <span class="kicker">Student profile</span>
              <h2>ابدأ محاولتك</h2>
            </div>
            <span class="locked-label">Source-locked</span>
          </div>
          <div class="student-grid">
            <label class="field"><span>اسم الطالب</span><input id="student-name" type="text" value="${escapeHtml(state.student.name)}" placeholder="اكتب اسم الطالب" autocomplete="name"></label>
            <label class="field"><span>اسم المدرسة</span><input id="school-name" type="text" value="${escapeHtml(state.student.school)}" placeholder="اكتب اسم المدرسة"></label>
          </div>
          <div class="branch-block">
            <span>الفرع</span>
            <div class="branch-toggle" role="group" aria-label="الفرع">
              <button type="button" data-branch="علمي" class="${state.student.branch === "علمي" ? "selected" : ""}">علمي</button>
              <button type="button" data-branch="أدبي" class="${state.student.branch === "أدبي" ? "selected" : ""}">أدبي</button>
            </div>
          </div>
          <p id="start-error" class="start-error" hidden></p>
          <div class="start-actions">
            ${hasAttempt ? `<button type="button" class="ghost-button" data-action="new-attempt">بدء محاولة جديدة</button><button type="button" class="primary-button" data-action="resume">استئناف المحاولة</button>` : `<button type="button" class="primary-button wide" data-action="start">ابدأ الدرس</button>`}
          </div>
          <p class="source-only-note">المحتوى والأسئلة والخيارات مأخوذة حصراً من المصدر المرفق.</p>
        </section>
      </main>
    `;
  }

  function renderActivityNav() {
    return `
      <aside class="exam-sidebar">
        <section class="progress-card">
          <span>نسبة الإنجاز</span>
          <div class="progress-number"><bdi dir="ltr">${progressPercent()}%</bdi><small><bdi dir="ltr">${totalAnswered()} / ${allItems().length}</bdi> إجابة</small></div>
          <div class="progress-bar"><span style="width:${progressPercent()}%"></span></div>
        </section>
        <section class="navigator-card">
          <div class="navigator-heading"><span>الأنشطة</span><bdi dir="ltr">${activities.length}</bdi></div>
          <div class="activity-nav-list">
            ${activities.map((activity, index) => `
              <button type="button" data-action="goto" data-index="${index}" class="activity-nav ${index === state.current ? "active" : ""} ${activityComplete(activity) ? "complete" : ""}">
                <span class="nav-index"><bdi dir="ltr">${index + 1}</bdi></span>
                <span class="nav-text"><b>${String.fromCharCode(65 + index)}</b><small>${activityAnsweredCount(activity)} / ${activity.items.length}</small></span>
                <span class="nav-state">${activityComplete(activity) ? "✓" : ""}</span>
              </button>
            `).join("")}
          </div>
        </section>
        <button type="button" class="sidebar-button" data-action="review">مراجعة الإجابات</button>
        <button type="button" class="sidebar-link" data-action="home">الرئيسية</button>
      </aside>
    `;
  }

  function inputMarkup(item, wide) {
    const value = escapeHtml(itemAnswer(item));
    return `<input type="text" class="answer-input ${wide ? "wide-input" : ""}" data-answer-id="${item.id}" value="${value}" autocomplete="off" aria-label="Answer">`;
  }

  function renderWritten(activity) {
    return `<div class="written-list" dir="ltr" lang="en">${activity.items.map((item, index) => `
      <article class="written-question">
        <span class="question-number"><bdi dir="ltr">${index + 1}</bdi></span>
        <div class="question-main"><p>${escapeHtml(item.prompt)}</p>${inputMarkup(item, true)}</div>
      </article>
    `).join("")}</div>`;
  }

  function renderChoice(activity) {
    return `<div class="choice-list" dir="ltr" lang="en">${activity.items.map((item, index) => `
      <article class="choice-question">
        <div class="question-line"><span class="question-number"><bdi dir="ltr">${index + 1}</bdi></span><p>${escapeHtml(item.prompt)}</p></div>
        <div class="choice-options" role="radiogroup" aria-label="Question ${index + 1}">
          ${item.options.map((option, optionIndex) => {
            const chosen = itemAnswer(item) === option;
            const letter = String.fromCharCode(97 + optionIndex);
            return `<button type="button" class="choice-option ${chosen ? "selected" : ""}" data-action="choice" data-answer-id="${item.id}" data-value="${escapeHtml(option)}" role="radio" aria-checked="${chosen ? "true" : "false"}"><span>${letter}</span><bdi>${escapeHtml(option)}</bdi></button>`;
          }).join("")}
        </div>
      </article>
    `).join("")}</div>`;
  }

  function renderFill(activity) {
    return `<div class="fill-list" dir="ltr" lang="en">${activity.items.map((item, index) => `
      <article class="fill-question">
        <span class="question-number"><bdi dir="ltr">${index + 1}</bdi></span>
        <p>${escapeHtml(item.before)}${inputMarkup(item, false)}${escapeHtml(item.after)}</p>
      </article>
    `).join("")}</div>`;
  }

  function renderActivityBody(activity) {
    if (activity.type === "written") return renderWritten(activity);
    if (activity.type === "choice") return renderChoice(activity);
    if (activity.type === "fill") return renderFill(activity);
    return "";
  }

  function renderExam() {
    const activity = currentActivity();
    root.innerHTML = `
      ${renderHeader()}
      <main class="exam-layout">
        <section class="exam-card">
          <div class="activity-header">
            <div class="activity-header-text">
              <span class="activity-caption">Activity ${String.fromCharCode(65 + state.current)}</span>
              <h1>${escapeHtml(activity.title)}</h1>
              ${sourcePill(activity)}
            </div>
            <div class="activity-count"><span>Activity</span><bdi dir="ltr">${state.current + 1} / ${activities.length}</bdi></div>
          </div>
          <div class="instruction-strip" dir="ltr" lang="en">${escapeHtml(activity.instruction)}</div>
          <div class="activity-note">${escapeHtml(activity.note)}</div>
          <div class="task-area">${renderActivityBody(activity)}</div>
          <div class="exam-footer">
            <button type="button" class="secondary-button" data-action="previous" ${state.current === 0 ? "disabled" : ""}>السابق</button>
            ${state.current === activities.length - 1 ? `<button type="button" class="primary-button" data-action="review">مراجعة الإجابات</button>` : `<button type="button" class="primary-button" data-action="next">التالي</button>`}
          </div>
        </section>
        ${renderActivityNav()}
      </main>
    `;
  }

  function renderReview() {
    root.innerHTML = `
      ${renderHeader()}
      <main class="review-shell">
        <section class="review-card">
          <div class="review-top">
            <div><span class="kicker">Review</span><h1>مراجعة الإجابات</h1><p>راجع الأنشطة قبل التسليم النهائي.</p></div>
            <div class="review-progress"><bdi dir="ltr">${totalAnswered()} / ${allItems().length}</bdi><span>إجابات مكتملة</span></div>
          </div>
          <div class="review-activities">
            ${activities.map((activity, index) => `
              <article class="review-activity">
                <div><span class="review-activity-index">${String.fromCharCode(65 + index)}</span><div><b>${escapeHtml(activity.sourceLabel)}</b><small><bdi dir="ltr">${activityAnsweredCount(activity)} / ${activity.items.length}</bdi> إجابة</small></div></div>
                <div class="review-actions"><span class="review-state ${activityComplete(activity) ? "done" : "pending"}">${activityComplete(activity) ? "مكتمل" : "غير مكتمل"}</span><button type="button" class="review-open" data-action="goto" data-index="${index}">فتح</button></div>
              </article>
            `).join("")}
          </div>
          <div class="review-footer">
            <button type="button" class="ghost-button" data-action="back-exam">العودة للأسئلة</button>
            <button type="button" class="primary-button" data-action="submit" ${totalAnswered() === allItems().length ? "" : "disabled"}>تسليم الاختبار</button>
          </div>
        </section>
      </main>
    `;
  }

  function displayAnswer(item) {
    return escapeHtml(itemAnswer(item) || "—");
  }

  function renderResultActivity(entry, index) {
    return `
      <section class="result-activity">
        <div class="result-activity-header"><div><span>${String.fromCharCode(65 + index)}</span><b>${escapeHtml(entry.activity.sourceLabel)}</b></div><small><bdi dir="ltr">${entry.activity.items.filter((item) => isCorrect(item)).length} / ${entry.activity.items.length}</bdi> صحيحة</small></div>
        <div class="result-items" dir="ltr" lang="en">
          ${entry.items.map(({ item, correct }) => `
            <article class="result-row ${correct ? "correct" : "incorrect"}">
              <span class="result-icon">${correct ? "✓" : "!"}</span>
              <div class="result-copy"><p>${escapeHtml(item.prompt || `${item.before}_____ ${item.after}`)}</p><div class="result-answer"><span>Your answer</span><bdi>${displayAnswer(item)}</bdi></div>${correct ? "" : `<div class="result-answer correct-answer"><span>Correct answer</span><bdi>${escapeHtml(item.answer)}</bdi></div>`}</div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderResults() {
    const data = computeResults();
    const status = data.score >= 50 ? "Pass" : "Fail";
    root.innerHTML = `
      ${renderHeader()}
      <main class="results-shell">
        <section class="results-hero">
          <div><span class="kicker light">Results</span><h1>نتيجة الدرس التاسع</h1><p>تم التصحيح وفق الإجابات الظاهرة في المصدر.</p></div>
          <div class="score-circle"><span>Score</span><bdi dir="ltr">${data.score.toFixed(2)}</bdi><small>/ 100.00</small></div>
        </section>
        <section class="result-metrics"><div><span>النسبة</span><bdi dir="ltr">${data.percentage.toFixed(2)}%</bdi></div><div><span>التقدير</span><bdi dir="ltr">${gradeFor(data.score)}</bdi></div><div><span>الحالة</span><bdi dir="ltr">${status}</bdi></div><div><span>الإجابات الصحيحة</span><bdi dir="ltr">${allItems().filter(({ item }) => isCorrect(item)).length} / ${allItems().length}</bdi></div></section>
        <section class="results-detail"><div class="results-detail-head"><div><span class="kicker">Source answer review</span><h2>تفصيل الإجابات</h2></div><span>${meta.totalActivities} Activities</span></div>${data.results.map(renderResultActivity).join("")}</section>
        <div class="results-actions"><button type="button" class="ghost-button" data-action="home">الرئيسية</button><button type="button" class="primary-button" data-action="print">طباعة النتيجة</button></div>
      </main>
    `;
  }

  function renderCurrent() {
    document.documentElement.dataset.theme = state.theme;
    if (state.submitted) return renderResults();
    if (state.view === "exam") return renderExam();
    if (state.view === "review") return renderReview();
    return renderHome();
  }

  function startAttempt({ reset = false, resume = false } = {}) {
    const name = document.getElementById("student-name")?.value.trim() || state.student.name;
    const school = document.getElementById("school-name")?.value.trim() || state.student.school;
    const error = document.getElementById("start-error");
    if (!name || !school) {
      if (error) { error.hidden = false; error.textContent = "يرجى كتابة اسم الطالب واسم المدرسة أولاً."; }
      return;
    }
    if (reset) {
      state.answers = {};
      state.current = 0;
      state.submitted = false;
      state.submittedAt = "";
    }
    state.student.name = name;
    state.student.school = school;
    state.started = true;
    state.submitted = false;
    state.view = "exam";
    if (!resume && !state.current) state.current = 0;
    save();
    renderCurrent();
  }

  function setAnswer(id, value) {
    state.answers[id] = value;
    save();
    const progressNodes = document.querySelectorAll(".compact-progress bdi, .progress-number bdi");
    progressNodes.forEach((node) => { node.textContent = `${progressPercent()}%`; });
    const bar = document.querySelector(".progress-bar > span");
    if (bar) bar.style.width = `${progressPercent()}%`;
    document.querySelectorAll(".activity-nav").forEach((button, index) => {
      button.classList.toggle("complete", activityComplete(activities[index]));
      const count = button.querySelector("small");
      if (count) count.innerHTML = `<bdi dir="ltr">${activityAnsweredCount(activities[index])} / ${activities[index].items.length}</bdi>`;
      const stateMark = button.querySelector(".nav-state");
      if (stateMark) stateMark.textContent = activityComplete(activities[index]) ? "✓" : "";
    });
  }

  function handleClick(event) {
    const target = event.target.closest("[data-action], [data-branch]");
    if (!target) return;

    if (target.dataset.branch) {
      state.student.branch = target.dataset.branch;
      save();
      renderCurrent();
      return;
    }

    const action = target.dataset.action;
    if (!action) return;

    if (action === "theme") {
      state.theme = state.theme === "dark" ? "light" : "dark";
      save();
      renderCurrent();
      return;
    }
    if (action === "home") {
      state.view = "home";
      save();
      renderCurrent();
      return;
    }
    if (action === "start") return startAttempt();
    if (action === "resume") return startAttempt({ resume: true });
    if (action === "new-attempt") return startAttempt({ reset: true });
    if (action === "goto") {
      state.current = Number(target.dataset.index);
      state.view = "exam";
      save();
      renderCurrent();
      return;
    }
    if (action === "next") {
      state.current = Math.min(activities.length - 1, state.current + 1);
      save();
      renderCurrent();
      return;
    }
    if (action === "previous") {
      state.current = Math.max(0, state.current - 1);
      save();
      renderCurrent();
      return;
    }
    if (action === "review") {
      state.view = "review";
      save();
      renderCurrent();
      return;
    }
    if (action === "back-exam") {
      state.view = "exam";
      save();
      renderCurrent();
      return;
    }
    if (action === "choice") {
      setAnswer(target.dataset.answerId, target.dataset.value);
      document.querySelectorAll(`[data-answer-id="${CSS.escape(target.dataset.answerId)}"]`).forEach((button) => {
        button.classList.toggle("selected", button.dataset.value === target.dataset.value);
        button.setAttribute("aria-checked", button.dataset.value === target.dataset.value ? "true" : "false");
      });
      return;
    }
    if (action === "submit") {
      if (totalAnswered() !== allItems().length) return;
      state.submitted = true;
      state.submittedAt = new Date().toISOString();
      save();
      renderCurrent();
      return;
    }
    if (action === "print") {
      window.print();
    }
  }

  function handleInput(event) {
    const input = event.target.closest("[data-answer-id]");
    if (!input) return;
    setAnswer(input.dataset.answerId, input.value);
  }

  function init() {
    document.addEventListener("click", handleClick);
    document.addEventListener("input", handleInput);
    renderCurrent();
  }

  init();
}());
