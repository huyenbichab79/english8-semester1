import { useState } from "react";

const quizQuestions = [
  {
    category: "VOCABULARY",
    question:
      "Which word means “to look through information on the Internet”?",
    options: ["browse", "upload", "advise", "focus"],
    answer: "browse",
    explanation:
      "Browse means to look through websites or online information.",
  },
  {
    category: "VOCABULARY",
    question:
      "Which word means “a message from an app or website that gives new information”?",
    options: ["account", "notification", "competition", "pressure"],
    answer: "notification",
    explanation:
      "A notification is an alert or message from an app or website.",
  },
  {
    category: "VOCABULARY",
    question:
      "Which word describes the ability to work successfully with other people?",
    options: ["schoolwork", "teamwork", "stress", "media"],
    answer: "teamwork",
    explanation:
      "Teamwork means working effectively together as a group.",
  },
  {
    category: "VOCABULARY",
    question:
      "Which word means “to give someone advice about what they should do”?",
    options: ["connect", "post", "advise", "share"],
    answer: "advise",
    explanation:
      "Advise means to suggest what another person should do.",
  },
  {
    category: "GRAMMAR",
    question: "Which sentence is a simple sentence?",
    options: [
      "I felt tired, but I finished my homework.",
      "Lan joined the club, and she made new friends.",
      "Nam logs on and checks his messages.",
      "I had a test, so I studied carefully.",
    ],
    answer: "Nam logs on and checks his messages.",
    explanation:
      "This sentence has one subject and two verbs, but only one independent clause.",
  },
  {
    category: "GRAMMAR",
    question:
      "Choose the best conjunction: Mai enjoys social media, ______ she limits her screen time.",
    options: ["and", "but", "so", "for"],
    answer: "but",
    explanation:
      "But shows a contrast between enjoying social media and limiting screen time.",
  },
  {
    category: "GRAMMAR",
    question: "Which sentence is punctuated correctly?",
    options: [
      "I felt stressed so, I took a break.",
      "I felt stressed, so I took a break.",
      "I felt, stressed so I took a break.",
      "I felt stressed so I, took a break.",
    ],
    answer: "I felt stressed, so I took a break.",
    explanation:
      "Use a comma before a coordinating conjunction that joins two independent clauses.",
  },
  {
    category: "GRAMMAR",
    question: "Which sentence uses “therefore” correctly?",
    options: [
      "She studied hard, therefore she passed the test.",
      "She studied hard therefore; she passed the test.",
      "She studied hard; therefore, she passed the test.",
      "She studied; hard therefore she passed the test.",
    ],
    answer: "She studied hard; therefore, she passed the test.",
    explanation:
      "Use a semicolon before “therefore” and a comma after it.",
  },
];

export default function Quiz3Page({ onBack, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [progressSaved, setProgressSaved] = useState(false);

  const question = quizQuestions[currentQuestion];

  const progress =
    ((currentQuestion + (finished ? 1 : 0)) / quizQuestions.length) * 100;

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

  const resultMessage = () => {
    if (score === 8) {
      return {
        icon: "🏆",
        title: "Perfect Score!",
        message: "Excellent! You have mastered Unit 3.",
      };
    }

    if (score >= 6) {
      return {
        icon: "🌟",
        title: "Great Work!",
        message: "You understand most of the Unit 3 content.",
      };
    }

    if (score >= 4) {
      return {
        icon: "👏",
        title: "Good Effort!",
        message: "Review a few lessons and try the quiz again.",
      };
    }

    return {
      icon: "💪",
      title: "Keep Practising!",
      message: "Return to Vocabulary and Grammar before trying again.",
    };
  };

  const result = resultMessage();

  return (
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#1D332C]">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border-2 border-[#1D332C] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 3
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2rem] border-2 border-[#1D332C] bg-[#B37A56] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-[#1D332C] bg-[#D2B6A5]" />
          <div className="absolute bottom-4 right-12 rotate-12 text-7xl">
            🏁
          </div>

          <div className="relative max-w-3xl">
            <span className="inline-block border-2 border-[#1D332C] bg-[#BEDBD2] px-4 py-2 text-sm font-black tracking-[0.2em] text-[#1D332C] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              FINAL QUIZ
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Unit 3 Challenge
            </h1>

            <p className="mt-4 text-lg font-bold text-[#F1EDEB]">
              Test your vocabulary and grammar knowledge. Take your time and
              choose carefully.
            </p>
          </div>
        </header>

        <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-white p-5 shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
          <div className="flex items-center justify-between gap-4">
            <span className="font-black">
              Progress
            </span>

            <span className="font-black">
              {finished
                ? quizQuestions.length
                : currentQuestion + 1}
              /{quizQuestions.length}
            </span>
          </div>

          <div className="mt-3 h-5 overflow-hidden rounded-full border-2 border-[#1D332C] bg-[#F7F4F2]">
            <div
              className="h-full bg-[#8CC7B5] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        {!finished ? (
          <section className="mt-8 rounded-[2rem] border-2 border-[#1D332C] bg-[#BEDBD2] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span
                className={`rounded-full border-2 border-[#1D332C] px-4 py-2 text-sm font-black ${
                  question.category === "VOCABULARY"
                    ? "bg-[#D2B6A5]"
                    : "bg-[#BF977D] text-white"
                }`}
              >
                {question.category}
              </span>

              <span className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-2 font-black">
                Score: {score}/{quizQuestions.length}
              </span>
            </div>

            <div className="mt-7 rounded-[1.5rem] border-2 border-[#1D332C] bg-[#1D332C] p-6 text-white md:p-8">
              <p className="font-black tracking-[0.2em] text-[#D9E9E4]">
                QUESTION {currentQuestion + 1}
              </p>

              <h2 className="mt-5 text-xl font-black leading-relaxed md:text-3xl">
                {question.question}
              </h2>

              <div className="mt-7 grid gap-4">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect =
                    checked && option === question.answer;
                  const isWrong =
                    checked &&
                    isSelected &&
                    option !== question.answer;

                  let optionStyle =
                    "bg-white text-[#1D332C] hover:bg-[#EEF3F2]";

                  if (isSelected) {
                    optionStyle = "bg-[#D2B6A5] text-[#1D332C]";
                  }

                  if (isCorrect) {
                    optionStyle = "bg-[#BEDBD2] text-[#1D332C]";
                  }

                  if (isWrong) {
                    optionStyle = "bg-[#BF977D] text-[#1D332C]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={checked}
                      onClick={() => setSelectedAnswer(option)}
                      className={`flex items-center gap-4 rounded-xl border-2 border-white p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-[#1D332C] bg-white text-[#1D332C]">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div
                  className={`mt-7 rounded-xl border-2 border-white p-5 text-[#1D332C] ${
                    selectedAnswer === question.answer
                      ? "bg-[#BEDBD2]"
                      : "bg-[#D2B6A5]"
                  }`}
                >
                  <p className="font-black">
                    {selectedAnswer === question.answer
                      ? "Correct! Excellent work. 🎉"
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
                    className="rounded-full border-2 border-white bg-[#B37A56] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="rounded-full border-2 border-white bg-[#D2B6A5] px-7 py-3 font-black text-[#1D332C] shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
                  >
                    {currentQuestion === quizQuestions.length - 1
                      ? "See Final Result"
                      : "Next Question →"}
                  </button>
                )}
              </div>
            </div>
          </section>
        ) : (
          <section className="mt-8 rounded-[2rem] border-2 border-[#1D332C] bg-[#BEDBD2] p-8 text-center shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-12">
            <div className="text-8xl">
              {result.icon}
            </div>

            <p className="mt-5 font-black tracking-[0.2em]">
              QUIZ COMPLETE
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-6xl">
              {result.title}
            </h2>

            <div className="mx-auto mt-7 max-w-lg rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-7 shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              <p className="text-6xl font-black text-[#B37A56]">
                {score}/8
              </p>

              <p className="mt-4 text-xl font-bold text-[#5D6965]">
                {result.message}
              </p>
            </div>

            <button
              type="button"
              onClick={restartQuiz}
              className="mt-8 rounded-full border-2 border-[#1D332C] bg-[#B37A56] px-7 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
            >
              Try Quiz Again
            </button>
          </section>
        )}
      </div>
    </main>
  );
}