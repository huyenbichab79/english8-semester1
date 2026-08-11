import { useState } from "react";

const quizQuestions = [
  {
    level: "MEDIUM",
    category: "VOCABULARY",
    question:
      "Which tree has small orange fruit and is often displayed at Tet?",
    options: [
      "kumquat tree",
      "peach tree",
      "bamboo pole",
      "flower village",
    ],
    answer: "kumquat tree",
    explanation:
      "A kumquat tree has small orange fruit and is a popular Tet decoration.",
  },
  {
    level: "MEDIUM",
    category: "VOCABULARY",
    question:
      "Which flowers are popular in northern Viet Nam during Tet?",
    options: [
      "peach blossoms",
      "lotus flowers",
      "sunflowers",
      "orchids",
    ],
    answer: "peach blossoms",
    explanation:
      "Peach blossoms are a traditional Tet decoration in northern Viet Nam.",
  },
  {
    level: "MEDIUM",
    category: "VOCABULARY",
    question:
      "A tall bamboo stick put up during Tet is called a ______.",
    options: [
      "bamboo pole",
      "wooden bell",
      "flower tree",
      "family altar",
    ],
    answer: "bamboo pole",
    explanation:
      "A bamboo pole is a traditional Tet decoration also known as a cây nêu.",
  },
  {
    level: "MEDIUM",
    category: "VOCABULARY",
    question:
      "A wish for grandparents to live a long life is a wish for ______.",
    options: [
      "longevity",
      "decoration",
      "ceremony",
      "bad luck",
    ],
    answer: "longevity",
    explanation:
      "Longevity means living for a long time.",
  },
  {
    level: "MEDIUM",
    category: "VOCABULARY",
    question:
      "Which phrase means “cây được trồng hoặc đặt để trang trí”?",
    options: [
      "ornamental tree",
      "flower village",
      "bamboo pole",
      "peach fruit",
    ],
    answer: "ornamental tree",
    explanation:
      "An ornamental tree is grown mainly to make a place look attractive.",
  },
  {
    level: "MEDIUM",
    category: "VOCABULARY",
    question:
      "Many Vietnamese families ______ their ancestors during Tet.",
    options: [
      "worship",
      "release",
      "admire",
      "decorate",
    ],
    answer: "worship",
    explanation:
      "Worship means to show deep respect to a god or ancestors.",
  },
  {
    level: "MEDIUM",
    category: "GRAMMAR",
    question:
      "It is ______ old custom in this village.",
    options: [
      "a",
      "an",
      "the",
      "no article",
    ],
    answer: "an",
    explanation:
      "Old begins with a vowel sound, so we use “an”.",
  },
  {
    level: "GOOD",
    category: "GRAMMAR",
    question:
      "Learning about local customs is ______ useful activity.",
    options: [
      "a",
      "an",
      "the",
      "no article",
    ],
    answer: "a",
    explanation:
      "Useful begins with the consonant sound /j/, so we use “a”.",
  },
  {
    level: "GOOD",
    category: "GRAMMAR",
    question:
      "Many festivals are held near ______ Mekong River.",
    options: [
      "a",
      "an",
      "the",
      "no article",
    ],
    answer: "the",
    explanation:
      "Use “the” before the names of rivers.",
  },
  {
    level: "ADVANCED",
    category: "GRAMMAR",
    question:
      "Choose the correct articles: We visited ______ ancient pagoda. ______ pagoda was very peaceful.",
    options: [
      "an / The",
      "a / A",
      "the / An",
      "no article / The",
    ],
    answer: "an / The",
    explanation:
      "Use “an” when mentioning the pagoda for the first time, then use “the” because it is now specific.",
  },
];

const levelStyles = {
  MEDIUM: "bg-[#B57E5A] text-[#3B2B21]",
  GOOD: "bg-[#71BFA8] text-[#2C4E44]",
  ADVANCED: "bg-[#AED7CB] text-[#27443B]",
};

const levelNames = {
  MEDIUM: "MEDIUM",
  GOOD: "GOOD",
  ADVANCED: "ADVANCED",
};

export default function Quiz5Page({ onBack, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [progressSaved, setProgressSaved] = useState(false);

  const question = quizQuestions[currentQuestion];

  const progress = finished
    ? 100
    : ((currentQuestion + 1) / quizQuestions.length) * 100;

  const checkAnswer = () => {
    if (!selectedAnswer || checked) return;

    if (selectedAnswer === question.answer) {
      setScore((previousScore) => previousScore + 1);
    }

    setChecked(true);
  };

  const nextQuestion = () => {
    if (currentQuestion === quizQuestions.length - 1) {
      setFinished(true);
      if (!progressSaved && onComplete) {
        setProgressSaved(true);
        onComplete({
          correctAnswers: score,
          totalQuestions: quizQuestions.length,
        });
      }
      return;
    }

    setCurrentQuestion((previousQuestion) => previousQuestion + 1);
    setSelectedAnswer("");
    setChecked(false);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setChecked(false);
    setScore(0);
    setFinished(false);
    setProgressSaved(false);
  };

  const result =
    score >= 9
      ? {
          icon: "🏆",
          title: "Excellent Work!",
          message:
            "You have a strong understanding of Unit 5.",
        }
      : score >= 7
        ? {
            icon: "🌟",
            title: "Good Job!",
            message:
              "You understand most of the important words and grammar.",
          }
        : score >= 5
          ? {
              icon: "👍",
              title: "Nice Effort!",
              message:
                "Review a few lessons and try the quiz again.",
            }
          : {
              icon: "💪",
              title: "Keep Practising!",
              message:
                "Return to Vocabulary and Grammar before trying again.",
            };

  return (
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#3B2B21]">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border-2 border-[#644938] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 5
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2.5rem] border-2 border-[#644938] bg-gradient-to-br from-[#936242] via-[#B17651] to-[#644938] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-11">
          <div className="absolute -right-12 -top-16 text-[11rem] opacity-20">
            🏆
          </div>

          <div className="absolute bottom-6 right-10 hidden text-7xl md:block">
            🏮
          </div>

          <div className="relative max-w-4xl">
            <span className="inline-block rounded-full border-2 border-white bg-[#B57E5A] px-5 py-2 text-sm font-black tracking-[0.18em] text-[#644938]">
              UNIT 5 FINAL QUIZ
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Customs and Traditions
              <span className="block text-[#D8BFAF]">
                Knowledge Challenge
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-[#F7F4F2]">
              Complete ten questions arranged from medium to advanced level.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#B57E5A] px-4 py-2 font-black text-[#3B2B21]">
                7 Medium
              </span>

              <span className="rounded-full bg-[#71BFA8] px-4 py-2 font-black text-[#2C4E44]">
                2 Good
              </span>

              <span className="rounded-full bg-[#AED7CB] px-4 py-2 font-black text-[#27443B]">
                1 Advanced
              </span>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-[2rem] border-2 border-[#644938] bg-white p-5 shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
          <div className="flex items-center justify-between gap-4">
            <span className="font-black">
              Quiz Progress
            </span>

            <span className="font-black">
              {finished
                ? quizQuestions.length
                : currentQuestion + 1}
              /{quizQuestions.length}
            </span>
          </div>

          <div className="mt-3 h-5 overflow-hidden rounded-full border-2 border-[#644938] bg-[#F9F7F6]">
            <div
              className="h-full bg-[#3E8B74] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        {!finished ? (
          <section className="mt-8 rounded-[2.5rem] border-2 border-[#644938] bg-[#B57E5A] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className={`rounded-full border-2 border-[#644938] px-4 py-2 text-sm font-black ${
                  question.category === "VOCABULARY"
                    ? "bg-white"
                    : "bg-[#3E8B74] text-white"
                }`}
              >
                {question.category}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-sm font-black ${
                  levelStyles[question.level]
                }`}
              >
                {levelNames[question.level]}
              </span>

              <span className="rounded-full border-2 border-[#644938] bg-white px-5 py-2 font-black">
                Score: {score}/{quizQuestions.length}
              </span>
            </div>

            <div className="mt-7 rounded-[2rem] border-2 border-[#644938] bg-[#3B2B21] p-6 text-white md:p-8">
              <p className="font-black tracking-[0.18em] text-[#D8BFAF]">
                QUESTION {currentQuestion + 1}
              </p>

              <h2 className="mt-5 text-xl font-black leading-relaxed md:text-3xl">
                {question.question}
              </h2>

              <div className="mt-7 grid gap-4">
                {question.options.map((option, index) => {
                  const isSelected =
                    selectedAnswer === option;

                  const isCorrect =
                    checked && option === question.answer;

                  const isWrong =
                    checked &&
                    isSelected &&
                    option !== question.answer;

                  let optionStyle =
                    "bg-white text-[#3B2B21] hover:bg-[#F9F7F6]";

                  if (isSelected) {
                    optionStyle =
                      "bg-[#B57E5A] text-[#3B2B21]";
                  }

                  if (isCorrect) {
                    optionStyle =
                      "bg-[#BEDBD2] text-[#3B2B21]";
                  }

                  if (isWrong) {
                    optionStyle =
                      "bg-[#D2B6A5] text-[#3B2B21]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={checked}
                      onClick={() =>
                        setSelectedAnswer(option)
                      }
                      className={`flex items-center gap-4 rounded-2xl border-2 border-white p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-[#644938] bg-white text-[#644938]">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div
                  className={`mt-7 rounded-2xl border-2 border-white p-5 text-[#3B2B21] ${
                    selectedAnswer === question.answer
                      ? "bg-[#BEDBD2]"
                      : "bg-[#D2B6A5]"
                  }`}
                >
                  <p className="font-black">
                    {selectedAnswer === question.answer
                      ? "Correct! Well done. 🎉"
                      : `Correct answer: ${question.answer}`}
                  </p>

                  <p className="mt-2 font-semibold">
                    {question.explanation}
                  </p>
                </div>
              )}

              <div className="mt-7 flex justify-end">
                {!checked ? (
                  <button
                    type="button"
                    disabled={!selectedAnswer}
                    onClick={checkAnswer}
                    className="rounded-full border-2 border-white bg-[#8DC7B6] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="rounded-full border-2 border-white bg-[#B57E5A] px-7 py-3 font-black text-[#3B2B21] shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                  >
                    {currentQuestion ===
                    quizQuestions.length - 1
                      ? "See Final Result"
                      : "Next Question →"}
                  </button>
                )}
              </div>
            </div>
          </section>
        ) : (
          <section className="mt-8 rounded-[2.5rem] border-2 border-[#644938] bg-[#3E8B74] p-8 text-center text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-12">
            <div className="text-8xl">
              {result.icon}
            </div>

            <p className="mt-5 font-black tracking-[0.18em]">
              QUIZ COMPLETE
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-6xl">
              {result.title}
            </h2>

            <div className="mx-auto mt-7 max-w-lg rounded-[2rem] border-2 border-[#644938] bg-white p-7 text-[#3B2B21] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              <p className="text-6xl font-black text-[#51B194]">
                {score}/{quizQuestions.length}
              </p>

              <p className="mt-4 text-xl font-bold text-[#5D6965]">
                {result.message}
              </p>
            </div>

            <button
              type="button"
              onClick={restartQuiz}
              className="mt-8 rounded-full border-2 border-[#644938] bg-[#B57E5A] px-7 py-3 font-black text-[#3B2B21] shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
            >
              Try Quiz Again
            </button>
          </section>
        )}
      </div>
    </main>
  );
}