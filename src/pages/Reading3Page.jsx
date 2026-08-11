import { useState } from "react";

import Grade8AudioPanel from "./Grade8AudioPanel";
const readingPassages = [
  {
    id: "balance",
    number: "01",
    label: "TEEN STRESS",
    title: "Finding My Balance",
    icon: "🧠",
    color: "bg-[#BEDBD2]",
    shadow: "shadow-[0_12px_28px_rgba(62,93,90,0.10)]",
    text: [
      `Last month, Minh felt stressed because he had too much schoolwork. He studied late every night, checked his phone during breaks, and worried about his midterm tests. Although he spent many hours at his desk, he could not concentrate well.`,
      `Minh decided to change his daily routine. He made a simple study plan and divided large tasks into smaller ones. He also turned off unnecessary notifications while studying. After forty minutes of work, he took a short break, drank water, or walked around the house.`,
      `Minh also talked to his parents and teachers when he needed support. His schedule was still busy, but he felt calmer and more confident. He learned that working longer does not always mean working better.`,
    ],
    questions: [
      {
        question: "Minh felt stressed because he had too much schoolwork.",
        options: ["True", "False"],
        answer: "True",
        explanation:
          "The passage says that Minh had too much schoolwork.",
      },
      {
        question: "Minh could concentrate well while checking his phone.",
        options: ["True", "False"],
        answer: "False",
        explanation:
          "He checked his phone during breaks, but he could not concentrate well.",
      },
      {
        question: "Minh divided large tasks into smaller ones.",
        options: ["True", "False"],
        answer: "True",
        explanation:
          "This was one of the changes in his new study routine.",
      },
      {
        question: "Minh stopped asking other people for support.",
        options: ["True", "False"],
        answer: "False",
        explanation:
          "He talked to his parents and teachers when he needed support.",
      },
    ],
  },
  {
    id: "digital",
    number: "02",
    label: "DIGITAL BALANCE",
    title: "The No-Notification Club",
    icon: "📵",
    color: "bg-[#BEDBD2]",
    shadow: "shadow-[0_12px_28px_rgba(62,93,90,0.10)]",
    text: [
      `At Green Hill School, a group of teenagers created the No-Notification Club. The idea began when Hoa noticed that many students checked their phones during homework, meals, and conversations with friends.`,
      `Club members do not have to stop using social media. Instead, they learn how to use technology more wisely. During club meetings, students discuss online safety, screen time, and ways to focus. They also take part in activities such as sports, drawing, reading, and teamwork games.`,
      `After joining the club, Hoa still uses her phone every day. However, she no longer checks every notification immediately. She says that she now sleeps better, finishes her homework faster, and enjoys face-to-face conversations more.`,
    ],
    questions: [
      {
        question: "Why did the students create the club?",
        options: [
          "They wanted new phones.",
          "Many students checked their phones too often.",
          "They disliked all school clubs.",
          "Their teachers banned social media.",
        ],
        answer: "Many students checked their phones too often.",
        explanation:
          "Hoa noticed that students checked their phones during many daily activities.",
      },
      {
        question: "What do club members learn?",
        options: [
          "How to avoid all technology",
          "How to build a website",
          "How to use technology wisely",
          "How to buy a new phone",
        ],
        answer: "How to use technology wisely",
        explanation:
          "The club teaches students to use technology in a balanced way.",
      },
      {
        question: "Which activity is NOT mentioned?",
        options: ["Drawing", "Sports", "Cooking", "Reading"],
        answer: "Cooking",
        explanation:
          "The passage mentions sports, drawing, reading, and teamwork games.",
      },
      {
        question: "What changed after Hoa joined the club?",
        options: [
          "She stopped using her phone completely.",
          "She checked more notifications.",
          "She finished her homework faster.",
          "She left social media forever.",
        ],
        answer: "She finished her homework faster.",
        explanation:
          "Hoa says that she now finishes her homework faster.",
      },
    ],
  },
];

export default function Reading3Page({ onBack }) {
  const [activePassage, setActivePassage] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [scores, setScores] = useState([0, 0]);
  const [completedPassages, setCompletedPassages] = useState([false, false]);

  const passage = readingPassages[activePassage];
  const question = passage.questions[currentQuestion];
  const isLastQuestion =
    currentQuestion === passage.questions.length - 1;

  const selectPassage = (index) => {
    setActivePassage(index);
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setChecked(false);
  };

  const checkAnswer = () => {
    if (!selectedAnswer || checked) return;

    if (selectedAnswer === question.answer) {
      setScores((previousScores) => {
        const updatedScores = [...previousScores];
        updatedScores[activePassage] += 1;
        return updatedScores;
      });
    }

    setChecked(true);
  };

  const nextQuestion = () => {
    if (isLastQuestion) {
      setCompletedPassages((previousStatus) => {
        const updatedStatus = [...previousStatus];
        updatedStatus[activePassage] = true;
        return updatedStatus;
      });

      return;
    }

    setCurrentQuestion((previousQuestion) => previousQuestion + 1);
    setSelectedAnswer("");
    setChecked(false);
  };

  const restartPassage = () => {
    setScores((previousScores) => {
      const updatedScores = [...previousScores];
      updatedScores[activePassage] = 0;
      return updatedScores;
    });

    setCompletedPassages((previousStatus) => {
      const updatedStatus = [...previousStatus];
      updatedStatus[activePassage] = false;
      return updatedStatus;
    });

    setCurrentQuestion(0);
    setSelectedAnswer("");
    setChecked(false);
  };

  const totalScore = scores.reduce(
    (total, currentScore) => total + currentScore,
    0
  );

  return (
    <main className="min-h-screen bg-[#F6F9F8] px-4 py-6 text-[#1D332C]">
      <Grade8AudioPanel
        title="Reading Audio · Unit 3"
        subtitle="Choose the passage, select an English voice, and listen at a clear speed."
        items={
          readingPassages.map((passage) => ({
              label: passage.title,
              text: passage.text.join(" "),
            }))
        }
      />
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border-2 border-[#1D332C] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 3
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2rem] border-2 border-[#1D332C] bg-[#B37A56] p-7 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border-2 border-[#1D332C] bg-[#D2B6A5]" />
          <div className="absolute bottom-5 right-16 rotate-12 text-7xl">
            📖
          </div>

          <div className="relative max-w-3xl">
            <span className="inline-block border-2 border-[#1D332C] bg-[#BEDBD2] px-4 py-2 text-sm font-black tracking-[0.2em] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              READING LAB
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Read. Think. Discover.
            </h1>

            <p className="mt-4 text-lg font-bold">
              Explore teen life through short stories and interactive reading
              challenges.
            </p>

            <div className="mt-6 inline-block rounded-full border-2 border-[#1D332C] bg-white px-5 py-2 font-black">
              Total score: {totalScore}/8
            </div>
          </div>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {readingPassages.map((item, index) => {
            const isActive = activePassage === index;
            const isCompleted = completedPassages[index];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectPassage(index)}
                className={`rounded-[1.5rem] border-2 border-[#1D332C] p-6 text-left transition ${
                  isActive
                    ? `${item.color} ${item.shadow} -translate-y-1`
                    : "bg-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-black tracking-[0.2em]">
                      STORY {item.number}
                    </p>
                    <h2 className="mt-2 text-2xl font-black">
                      {item.title}
                    </h2>
                  </div>

                  <span className="text-5xl">{item.icon}</span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="rounded-full border-2 border-[#1D332C] bg-white px-3 py-1 text-xs font-black">
                    {item.label}
                  </span>

                  <span className="font-black">
                    {isCompleted
                      ? `Completed: ${scores[index]}/4 ✅`
                      : `Score: ${scores[index]}/4`}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <article
            className={`rounded-[2rem] border-2 border-[#1D332C] ${passage.color} p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-black tracking-[0.2em]">
                  {passage.label}
                </p>
                <h2 className="mt-2 text-3xl font-black">
                  {passage.icon} {passage.title}
                </h2>
              </div>

              <div className="rotate-2 border-2 border-[#1D332C] bg-white px-4 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
                STORY {passage.number}
              </div>
            </div>

            <div className="mt-7 space-y-5 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6">
              {passage.text.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-lg font-semibold leading-8 text-[#5D6965]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border-2 border-[#1D332C] bg-[#D2B6A5] p-4">
              <p className="font-black">
                💡 Reading tip: Look for key words before choosing an answer.
              </p>
            </div>
          </article>

          <section className="rounded-[2rem] border-2 border-[#1D332C] bg-[#1D332C] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            {!completedPassages[activePassage] ? (
              <>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#BEDBD2] px-4 py-2 text-sm font-black text-[#1D332C]">
                    QUESTION {currentQuestion + 1}
                  </span>

                  <span className="font-black text-[#D9E9E4]">
                    {currentQuestion + 1}/{passage.questions.length}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-black leading-snug">
                  {question.question}
                </h3>

                <div className="mt-6 grid gap-4">
                  {question.options.map((option) => {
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
                        className={`rounded-xl border-2 border-white p-4 text-left font-black transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {checked && (
                  <div
                    className={`mt-6 rounded-xl border-2 border-white p-4 text-[#1D332C] ${
                      selectedAnswer === question.answer
                        ? "bg-[#BEDBD2]"
                        : "bg-[#D2B6A5]"
                    }`}
                  >
                    <p className="font-black">
                      {selectedAnswer === question.answer
                        ? "Correct! Great reading work. 🎉"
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
                      className="rounded-full border-2 border-white bg-[#B37A56] px-6 py-3 font-black transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={nextQuestion}
                      className="rounded-full border-2 border-white bg-[#D2B6A5] px-6 py-3 font-black text-[#1D332C] transition hover:-translate-y-1"
                    >
                      {isLastQuestion
                        ? "See Result"
                        : "Next Question →"}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="flex min-h-96 flex-col items-center justify-center text-center">
                <div className="text-7xl">
                  {scores[activePassage] === 4 ? "🏆" : "🌟"}
                </div>

                <h3 className="mt-5 text-3xl font-black">
                  Story Complete!
                </h3>

                <p className="mt-3 text-xl font-bold text-[#D9E9E4]">
                  You answered {scores[activePassage]} out of 4 questions
                  correctly.
                </p>

                <button
                  type="button"
                  onClick={restartPassage}
                  className="mt-7 rounded-full border-2 border-white bg-[#BEDBD2] px-6 py-3 font-black text-[#1D332C] transition hover:-translate-y-1"
                >
                  Read Again
                </button>
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}