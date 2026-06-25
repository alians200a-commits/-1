/* Source-faithful activity registry — Unit One / Lesson 9.
   Every question, option, answer and instruction is transcribed from the uploaded source only. */
(function () {
  "use strict";

  const activities = [
    {
      id: "a20",
      type: "written",
      sourceLabel: "تمرين A — كتاب النشاط صفحة 20",
      sourcePage: 20,
      title: "Answer the questions",
      instruction: "Answer the questions.",
      note: "اكتب الإجابة كما في النص.",
      items: [
        {
          id: "a20-1",
          prompt: "What did Najla like to do as a little girl?",
          answer: "She liked waiting at her doorstep for her father to arrive from work.",
          aliases: ["She liked waiting at her doorstep for her father to arrive from work"],
          marks: 5.72
        },
        {
          id: "a20-2",
          prompt: "What happened to Najla as a result of the bomb attack?",
          answer: "She lost much of her right arm and both legs.",
          aliases: ["She lost much of her right arm and both legs"],
          marks: 5.72
        },
        {
          id: "a20-3",
          prompt: "How did the Iraqi healthcare system help Najla?",
          answer: "It provided the necessary treatments and medication.",
          aliases: ["It provided the necessary treatments and medication"],
          marks: 5.72
        },
        {
          id: "a20-4",
          prompt: "How did Najla’s life change a second time?",
          answer: "She discovered table tennis.",
          aliases: ["She discovered table tennis"],
          marks: 5.72
        },
        {
          id: "a20-5",
          prompt: "Why did the prostheses help Najla play better?",
          answer: "Because she could play standing.",
          aliases: ["Because she could play standing"],
          marks: 5.72
        },
        {
          id: "a20-6",
          prompt: "How did Najla win the Paralympic gold medal?",
          answer: "She beat the Tokyo 2020 champion 3-1.",
          aliases: ["She beat the Tokyo 2020 champion 3-1", "She beat the Tokyo 2020 champion 3 – 1"],
          marks: 5.70
        },
        {
          id: "a20-7",
          prompt: "What did Najla say in an interview before the Paralympics?",
          answer: "That we can do anything with determination and resolve.",
          aliases: ["That we can do anything with determination and resolve", "We can do anything with determination and resolve"],
          marks: 5.70
        }
      ]
    },
    {
      id: "b20",
      type: "choice",
      sourceLabel: "تمرين B — كتاب النشاط صفحة 20",
      sourcePage: 20,
      title: "Read the article again and choose the correct answer",
      instruction: "Read the article again and choose the correct answer.",
      note: "اختر خياراً واحداً لكل سؤال.",
      items: [
        {
          id: "b20-1",
          prompt: "What did Najla want to do but couldn’t anymore?",
          options: ["go to school", "run around", "use a wheelchair"],
          answer: "run around",
          marks: 6
        },
        {
          id: "b20-2",
          prompt: "How old was Najla when she started playing table tennis?",
          options: ["10", "16", "19"],
          answer: "10",
          marks: 6
        },
        {
          id: "b20-3",
          prompt: "When Najla earned a place in the Iraqi Paralympic team, she started receiving",
          options: ["financial support", "educational support", "support from the Paralympic Games"],
          answer: "financial support",
          marks: 6
        },
        {
          id: "b20-4",
          prompt: "The prostheses allowed Najla to",
          options: ["play in a different position", "hold the racket with her other hand", "take part in competitions"],
          answer: "play in a different position",
          marks: 6
        },
        {
          id: "b20-5",
          prompt: "Najla won the Paris Paralympic gold medal in",
          options: ["2020", "2022", "2024"],
          answer: "2024",
          marks: 6
        }
      ]
    },
    {
      id: "c21",
      type: "fill",
      sourceLabel: "تمرين C — كتاب النشاط صفحة 21",
      sourcePage: 21,
      title: "Complete the sentences with a word or number from the text",
      instruction: "Complete the sentences with a word or number from the text.",
      note: "اكتب الكلمة أو الرقم المعلَّم في النص.",
      items: [
        {
          id: "c21-1",
          before: "Najla was only ",
          after: " years old when a bomb changed her life forever.",
          answer: "three",
          aliases: ["three", "3"],
          marks: 5
        },
        {
          id: "c21-2",
          before: "Najla had to learn to live in a ",
          after: ".",
          answer: "wheelchair",
          aliases: ["wheelchair"],
          marks: 5
        },
        {
          id: "c21-3",
          before: "When Najla started playing table tennis, she had to learn how to hold the racket in her ",
          after: " hand.",
          answer: "left",
          aliases: ["left"],
          marks: 5
        },
        {
          id: "c21-4",
          before: "Najla joined the Iraqi Paralympic team when she was ",
          after: ".",
          answer: "12",
          aliases: ["12", "twelve"],
          marks: 5
        },
        {
          id: "c21-5",
          before: "At 16, she won the ",
          after: " medal in the 2022 Asian Para Games.",
          answer: "gold",
          aliases: ["gold"],
          marks: 5
        },
        {
          id: "c21-6",
          before: "Her opponent in the final match of the Paris Paralympics had won first place in the Games in ",
          after: ".",
          answer: "2020",
          aliases: ["2020"],
          marks: 5
        }
      ]
    }
  ];

  window.SOURCE_ACTIVITIES = activities;
  window.SOURCE_METADATA = {
    platform: "منصة مدرسي",
    unit: "Unit One",
    lesson: "Lesson 9",
    arabicLesson: "الدرس التاسع",
    gradeLevel: "السادس الإعدادي",
    totalActivities: activities.length,
    totalAnswers: activities.flatMap((activity) => activity.items).length,
    totalMarks: 100
  };
}());
