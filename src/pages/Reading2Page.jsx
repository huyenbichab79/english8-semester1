import { useMemo, useState } from "react";

import Grade8AudioPanel from "./Grade8AudioPanel";
const readingLessons = [
  {
    id: 1,
    title: "A Morning on the Farm",
    icon: "🌾",
    instruction: "Read the passage and choose True or False.",
    passage: `Mai lives with her family in a small village. Every morning, 
she gets up early and helps her parents on their farm. Her father feeds the 
cattle while her mother collects eggs from the chickens. Mai often waters 
the vegetables and gives food to the ducks. During harvest time, the whole 
family works harder. They use a combine harvester to collect the rice. 
Although farm work is sometimes tiring, Mai enjoys the fresh air and the 
peaceful countryside. She thinks village life is simple but meaningful.`,
    questions: [
      {
        question: "Mai lives in a large city.",
        options: ["True", "False"],
        answer: "False",
      },
      {
        question: "Mai helps her parents on the farm.",
        options: ["True", "False"],
        answer: "True",
      },
      {
        question: "Mai's father feeds the cattle.",
        options: ["True", "False"],
        answer: "True",
      },
      {
        question: "Mai dislikes living in the countryside.",
        options: ["True", "False"],
        answer: "False",
      },
    ],
  },
  {
    id: 2,
    title: "A Visit to Green Village",
    icon: "🏡",
    instruction: "Read the passage and choose the correct answer.",
    passage: `Last Sunday, Nam visited Green Village with his classmates. 
They travelled there by bus. The village was surrounded by vast paddy 
fields and beautiful orchards. The local people were friendly and 
hospitable. First, the students watched farmers plough the fields and load 
rice onto a truck. Then, they visited an orchard and picked some oranges. 
At lunchtime, they enjoyed a local specialty made from rice. Nam took many 
photos because the village was very picturesque. He hopes to return there 
during the next harvest season.`,
    questions: [
      {
        question: "How did Nam and his classmates travel to the village?",
        options: ["By bus", "By ferry", "By train"],
        answer: "By bus",
      },
      {
        question: "What surrounded Green Village?",
        options: [
          "Tall buildings",
          "Paddy fields and orchards",
          "A large airport",
        ],
        answer: "Paddy fields and orchards",
      },
      {
        question: "What fruit did the students pick?",
        options: ["Apples", "Bananas", "Oranges"],
        answer: "Oranges",
      },
      {
        question: "Why did Nam take many photos?",
        options: [
          "The village was picturesque.",
          "The weather was rainy.",
          "The bus was new.",
        ],
        answer: "The village was picturesque.",
      },
    ],
  },
];

function Reading2Page({ onBack }) {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submittedLessons, setSubmittedLessons] = useState({});

  const currentLesson = readingLessons[lessonIndex];
  const currentAnswers = answers[currentLesson.id] || {};
  const isSubmitted = Boolean(submittedLessons[currentLesson.id]);

  const score = useMemo(() => {
    return currentLesson.questions.reduce((total, question, index) => {
      return total + (currentAnswers[index] === question.answer ? 1 : 0);
    }, 0);
  }, [currentAnswers, currentLesson]);

  const selectAnswer = (questionIndex, option) => {
    if (isSubmitted) return;

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentLesson.id]: {
        ...(previousAnswers[currentLesson.id] || {}),
        [questionIndex]: option,
      },
    }));
  };

  const checkAnswers = () => {
    setSubmittedLessons((previousLessons) => ({
      ...previousLessons,
      [currentLesson.id]: true,
    }));
  };

  const tryAgain = () => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentLesson.id]: {},
    }));

    setSubmittedLessons((previousLessons) => ({
      ...previousLessons,
      [currentLesson.id]: false,
    }));
  };

  const changeLesson = (index) => {
    setLessonIndex(index);
  };

  return (
    <main className="min-h-screen bg-[#F7F4F2] px-4 py-6 text-[#353B39]">
      <Grade8AudioPanel
        title="Reading Audio · Unit 2"
        subtitle="Choose the passage, select an English voice, and listen at a clear speed."
        items={
          readingLessons.map((lesson) => ({
              label: lesson.title,
              text: lesson.passage,
            }))
        }
      />
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 rounded-3xl border border-[#E0D2C9] bg-white p-5">
          <button
            type="button"
            onClick={onBack}
            className="mb-4 rounded-xl border border-[#DADCDC] bg-white px-4 py-2 font-semibold text-[#5D6965]"
          >
            ← Back to Unit 2
          </button>

          <p className="font-semibold text-[#755642]">
            Unit 2 · Life in the Countryside
          </p>

          <h1 className="mt-1 text-3xl font-bold text-[#353B39]">
            Reading
          </h1>

          <p className="mt-2 text-[#73827D]">
            Two short passages with only four questions each.
          </p>
        </header>

        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          {readingLessons.map((lesson, index) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => changeLesson(index)}
              className={`rounded-2xl border p-4 text-left ${
                lessonIndex === index
                  ? "border-[#B37A56] bg-[#F1EDEB]"
                  : "border-[#E8EAE9] bg-white"
              }`}
            >
              <span className="text-3xl">{lesson.icon}</span>

              <p className="mt-2 text-sm font-semibold text-[#755642]">
                Reading {lesson.id}
              </p>

              <p className="mt-1 text-lg font-bold text-[#47504D]">
                {lesson.title}
              </p>

              <p className="mt-1 text-sm text-[#73827D]">
                4 questions
              </p>
            </button>
          ))}
        </div>

        <section className="mb-6 rounded-3xl border border-[#E0D2C9] bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="text-5xl">{currentLesson.icon}</span>

            <div>
              <p className="font-semibold text-[#755642]">
                Reading {currentLesson.id}
              </p>

              <h2 className="text-2xl font-bold text-[#353B39]">
                {currentLesson.title}
              </h2>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-[#F7F4F2] p-5">
            <p className="whitespace-pre-line text-lg leading-8 text-[#47504D]">
              {currentLesson.passage}
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-[#D9E9E4] bg-white p-5">
          <h3 className="text-xl font-bold text-[#2D4F45]">
            {currentLesson.instruction}
          </h3>

          <p className="mt-1 text-[#73827D]">
            Take your time. There are only four questions.
          </p>

          <div className="mt-5 space-y-5">
            {currentLesson.questions.map((question, questionIndex) => {
              const studentAnswer = currentAnswers[questionIndex];

              return (
                <div
                  key={question.question}
                  className="rounded-2xl border border-[#E8EAE9] bg-[#F9F7F6] p-4"
                >
                  <p className="mb-3 font-semibold text-[#47504D]">
                    {questionIndex + 1}. {question.question}
                  </p>

                  <div
                    className={`grid gap-2 ${
                      question.options.length === 2
                        ? "sm:grid-cols-2"
                        : "sm:grid-cols-3"
                    }`}
                  >
                    {question.options.map((option) => {
                      const isSelected = studentAnswer === option;
                      const isCorrect =
                        isSubmitted && option === question.answer;
                      const isWrong =
                        isSubmitted &&
                        isSelected &&
                        option !== question.answer;

                      let buttonClass =
                        "border-[#E8EAE9] bg-white text-[#5D6965]";

                      if (isSelected) {
                        buttonClass =
                          "border-[#59B499] bg-[#F6F9F8] text-[#386356]";
                      }

                      if (isCorrect) {
                        buttonClass =
                          "border-[#59B499] bg-[#F6F9F8] text-[#386356]";
                      }

                      if (isWrong) {
                        buttonClass =
                          "border-[#B37A56] bg-[#F7F4F2] text-[#5F4535]";
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            selectAnswer(questionIndex, option)
                          }
                          className={`rounded-xl border px-4 py-3 text-left font-medium transition ${buttonClass}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <p
                      className={`mt-3 font-semibold ${
                        studentAnswer === question.answer
                          ? "text-[#437868]"
                          : "text-[#755642]"
                      }`}
                    >
                      {studentAnswer === question.answer
                        ? "✓ Correct!"
                        : `Correct answer: ${question.answer}`}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-[#E0D2C9] bg-[#F7F4F2] p-4">
            {!isSubmitted ? (
              <button
                type="button"
                onClick={checkAnswers}
                disabled={
                  Object.keys(currentAnswers).length <
                  currentLesson.questions.length
                }
                className="w-full rounded-xl bg-[#B37A56] px-5 py-4 text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check My Answers
              </button>
            ) : (
              <div className="text-center">
                <p className="font-semibold text-[#73827D]">
                  Your score
                </p>

                <p className="mt-1 text-4xl font-bold text-[#437868]">
                  {score} / 4
                </p>

                <p className="mt-2 font-semibold text-[#5D6965]">
                  {score === 4
                    ? "Excellent reading! 🌟"
                    : score >= 2
                    ? "Good work! Read once more and try again. 👍"
                    : "Do not worry. Read slowly and try again. 🌱"}
                </p>

                <button
                  type="button"
                  onClick={tryAgain}
                  className="mt-4 rounded-xl bg-[#459A80] px-6 py-3 font-bold text-white"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Reading2Page;