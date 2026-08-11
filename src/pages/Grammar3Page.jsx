import { useState } from "react";

const grammarLessons = [
  {
    id: "simple",
    number: "01",
    title: "Simple Sentences",
    icon: "🟦",
    description: "A simple sentence has one independent clause.",
    notes: [
      "It contains a subject and a verb.",
      "It expresses one complete idea.",
      "It may have a compound subject.",
      "It may contain more than one verb.",
    ],
    examples: [
      {
        sentence: "Lan studies every evening.",
        explanation: "One subject and one main verb.",
      },
      {
        sentence: "Mai and Hoa enjoy school clubs.",
        explanation: "A compound subject, but only one independent clause.",
      },
      {
        sentence: "Nam logs on and checks his messages.",
        explanation: "One subject with two verbs.",
      },
    ],
  },
  {
    id: "compound",
    number: "02",
    title: "Compound Sentences",
    icon: "🟪",
    description:
      "A compound sentence has two or more independent clauses.",
    notes: [
      "Each clause can stand alone as a complete sentence.",
      "The clauses have equal importance.",
      "They can be joined by a coordinating conjunction.",
      "They can also be joined by a semicolon.",
    ],
    examples: [
      {
        sentence: "I felt stressed, so I talked to my teacher.",
        explanation: "Two complete ideas joined by comma + so.",
      },
      {
        sentence: "Mai likes social media, but she limits her screen time.",
        explanation: "Two complete ideas joined by comma + but.",
      },
      {
        sentence: "The test was difficult; I stayed calm.",
        explanation: "Two related complete ideas joined by a semicolon.",
      },
    ],
  },
  {
    id: "connectors",
    number: "03",
    title: "Sentence Connectors",
    icon: "🔗",
    description: "Connect ideas clearly and correctly.",
    notes: [
      "Use a comma before and, but, or, so, yet, for, and nor.",
      "Use a semicolon before conjunctive adverbs.",
      "Use a comma after however, therefore, and consequently.",
      "Choose a connector that matches the meaning.",
    ],
    examples: [
      {
        sentence: "I wanted to join the club, but I was too busy.",
        explanation: "But shows contrast.",
      },
      {
        sentence: "She studied hard; therefore, she passed the test.",
        explanation: "Therefore shows a result.",
      },
      {
        sentence: "Turn off notifications; otherwise, you may lose focus.",
        explanation: "Otherwise shows a possible negative result.",
      },
    ],
  },
];

const coordinatingConjunctions = [
  {
    word: "for",
    meaning: "reason",
    example: "I stayed home, for I felt tired.",
  },
  {
    word: "and",
    meaning: "addition",
    example: "Lan joined the club, and she made new friends.",
  },
  {
    word: "nor",
    meaning: "negative addition",
    example: "He did not call, nor did he send a message.",
  },
  {
    word: "but",
    meaning: "contrast",
    example: "The test was difficult, but I stayed calm.",
  },
  {
    word: "or",
    meaning: "choice",
    example: "You can join the art club, or you can join the music club.",
  },
  {
    word: "yet",
    meaning: "unexpected contrast",
    example: "She felt nervous, yet she gave a great presentation.",
  },
  {
    word: "so",
    meaning: "result",
    example: "I had too much homework, so I made a study plan.",
  },
];

const practiceQuestions = [
  {
    type: "classification",
    question: "Mai and Lan join the school music club.",
    options: ["Simple sentence", "Compound sentence"],
    answer: "Simple sentence",
    explanation:
      "It has a compound subject, but only one independent clause.",
  },
  {
    type: "classification",
    question: "I wanted to relax, but I had a lot of homework.",
    options: ["Simple sentence", "Compound sentence"],
    answer: "Compound sentence",
    explanation:
      "Both parts can stand alone, and they are joined by “but”.",
  },
  {
    type: "choice",
    question:
      "Choose the best connector: I turned off my phone, ______ I could concentrate.",
    options: ["but", "so", "or", "yet"],
    answer: "so",
    explanation: "“So” introduces the result.",
  },
  {
    type: "choice",
    question:
      "Choose the best connector: Lan enjoys social media, ______ she does not use it during class.",
    options: ["and", "but", "so", "for"],
    answer: "but",
    explanation: "“But” shows contrast.",
  },
  {
    type: "choice",
    question:
      "Choose the best connector: You can ask your teacher, ______ you can talk to your parents.",
    options: ["or", "but", "so", "yet"],
    answer: "or",
    explanation: "“Or” presents a choice.",
  },
  {
    type: "punctuation",
    question: "Which sentence is punctuated correctly?",
    options: [
      "I felt stressed so, I took a break.",
      "I felt stressed, so I took a break.",
      "I felt stressed so I, took a break.",
      "I felt, stressed so I took a break.",
    ],
    answer: "I felt stressed, so I took a break.",
    explanation:
      "Use a comma before a coordinating conjunction joining two independent clauses.",
  },
  {
    type: "punctuation",
    question: "Which sentence is correct?",
    options: [
      "She studied hard, therefore she passed.",
      "She studied hard; therefore, she passed.",
      "She studied hard therefore; she passed.",
      "She studied; hard therefore she passed.",
    ],
    answer: "She studied hard; therefore, she passed.",
    explanation:
      "Use a semicolon before “therefore” and a comma after it.",
  },
  {
    type: "classification",
    question: "Nam logs on, checks his account, and reads notifications.",
    options: ["Simple sentence", "Compound sentence"],
    answer: "Simple sentence",
    explanation:
      "There is one subject with several verbs, but only one independent clause.",
  },
];

export default function Grammar3Page({ onBack, onComplete }) {
  const [activeLesson, setActiveLesson] = useState("simple");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [progressSaved, setProgressSaved] = useState(false);

  const currentLesson = grammarLessons.find(
    (lesson) => lesson.id === activeLesson
  );

  const question = practiceQuestions[currentQuestion];

  const checkAnswer = () => {
    if (!selectedAnswer || checked) return;

    if (selectedAnswer === question.answer) {
      setScore((previousScore) => previousScore + 1);
    }

    setChecked(true);
  };

  const nextQuestion = () => {
    if (currentQuestion === practiceQuestions.length - 1) {
      setFinished(true);
      if (!progressSaved && onComplete) {
        setProgressSaved(true);
        onComplete({
          correctAnswers: score,
          totalQuestions: practiceQuestions.length,
        });
      }
      return;
    }

    setCurrentQuestion((previousQuestion) => previousQuestion + 1);
    setSelectedAnswer("");
    setChecked(false);
  };

  const restartPractice = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setChecked(false);
    setScore(0);
    setFinished(false);
    setProgressSaved(false);
  };

  return (
    <main className="min-h-screen bg-[#F6F9F8] px-4 py-6 text-[#1D332C]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border-2 border-[#1D332C] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 3
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2rem] border-2 border-[#1D332C] bg-[#233E36] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="absolute right-4 top-4 text-6xl opacity-20">
            📝
          </div>

          <div className="relative grid items-center gap-8 md:grid-cols-[1.25fr_0.75fr]">
            <div>
              <span className="inline-block rounded-md border-2 border-[#1D332C] bg-[#BF977D] px-4 py-2 text-sm font-black tracking-[0.2em] text-[#1D332C] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
                GRAMMAR STUDIO
              </span>

              <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
                Build Better Sentences
              </h1>

              <p className="mt-4 max-w-2xl text-lg font-semibold text-[#EEF3F2]">
                Learn how to identify simple sentences and connect complete
                ideas into compound sentences.
              </p>
            </div>

            <div className="mx-auto flex h-56 w-56 flex-col justify-center rounded-3xl border-2 border-white bg-[#D2B6A5] p-5 text-[#1D332C] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              <p className="text-sm font-black tracking-widest">IDEA 1</p>
              <div className="my-4 h-1 bg-[#1D332C]" />
              <p className="text-center text-4xl font-black">+</p>
              <div className="my-4 h-1 bg-[#1D332C]" />
              <p className="text-right text-sm font-black tracking-widest">
                IDEA 2
              </p>
            </div>
          </div>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {grammarLessons.map((lesson) => {
            const isActive = activeLesson === lesson.id;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setActiveLesson(lesson.id)}
                className={`rounded-[1.5rem] border-2 border-[#1D332C] p-5 text-left shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 ${
                  isActive
                    ? "bg-[#BEDBD2]"
                    : "bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-black tracking-[0.2em]">
                    {lesson.number}
                  </span>
                  <span className="text-4xl">{lesson.icon}</span>
                </div>

                <h2 className="mt-5 text-2xl font-black">
                  {lesson.title}
                </h2>

                <p className="mt-2 font-semibold text-[#73827D]">
                  {lesson.description}
                </p>
              </button>
            );
          })}
        </section>

        <section className="mt-8 rounded-[2rem] border-2 border-[#1D332C] bg-white p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-black tracking-[0.2em] text-[#B37A56]">
                GRAMMAR NOTES
              </p>

              <h2 className="mt-2 text-3xl font-black">
                {currentLesson.icon} {currentLesson.title}
              </h2>

              <p className="mt-3 text-lg font-bold text-[#73827D]">
                {currentLesson.description}
              </p>

              <div className="mt-6 space-y-3">
                {currentLesson.notes.map((note, index) => (
                  <div
                    key={note}
                    className="flex gap-3 rounded-xl border-2 border-[#1D332C] bg-[#F6F9F8] p-4"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#233E36] text-sm font-black text-white">
                      {index + 1}
                    </span>

                    <p className="font-bold">{note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border-2 border-[#1D332C] bg-[#F1EDEB] p-5">
              <p className="text-sm font-black tracking-[0.2em]">
                EXAMPLES
              </p>

              <div className="mt-5 space-y-4">
                {currentLesson.examples.map((example) => (
                  <article
                    key={example.sentence}
                    className="rounded-xl border-2 border-[#1D332C] bg-white p-4 shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                  >
                    <p className="text-lg font-black text-[#437868]">
                      {example.sentence}
                    </p>

                    <p className="mt-2 font-semibold text-[#73827D]">
                      {example.explanation}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-[#D2B6A5] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div>
            <p className="text-sm font-black tracking-[0.2em]">
              FANBOYS
            </p>

            <h2 className="mt-2 text-3xl font-black">
              Coordinating Conjunctions
            </h2>

            <p className="mt-2 font-bold text-[#5D6965]">
              Use a comma before the conjunction when it connects two
              independent clauses.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {coordinatingConjunctions.map((item) => (
              <article
                key={item.word}
                className="rounded-2xl border-2 border-[#1D332C] bg-white p-5 shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-black uppercase text-[#437868]">
                    {item.word}
                  </h3>

                  <span className="rounded-full bg-[#D2B6A5] px-3 py-1 text-xs font-black uppercase">
                    {item.meaning}
                  </span>
                </div>

                <p className="mt-4 font-semibold text-[#5D6965]">
                  {item.example}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1D332C] bg-[#BEDBD2] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-black tracking-[0.2em]">
                SENTENCE MISSION
              </p>

              <h2 className="mt-1 text-3xl font-black">
                Grammar Challenge
              </h2>
            </div>

            <div className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-2 font-black">
              Score: {score}/{practiceQuestions.length}
            </div>
          </div>

          {!finished ? (
            <div className="mt-7 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#233E36] px-4 py-2 text-sm font-black text-white">
                  QUESTION {currentQuestion + 1}
                </span>

                <span className="font-black text-[#929E9A]">
                  {currentQuestion + 1}/{practiceQuestions.length}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-black md:text-2xl">
                {question.question}
              </h3>

              <div className="mt-6 grid gap-3">
                {question.options.map((option) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect =
                    checked && option === question.answer;
                  const isWrong =
                    checked &&
                    isSelected &&
                    option !== question.answer;

                  let optionClass = "bg-white";

                  if (isSelected) optionClass = "bg-[#E0D2C9]";
                  if (isCorrect) optionClass = "bg-[#BEDBD2]";
                  if (isWrong) optionClass = "bg-[#D2B6A5]";

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={checked}
                      onClick={() => setSelectedAnswer(option)}
                      className={`rounded-xl border-2 border-[#1D332C] p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionClass}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div
                  className={`mt-6 rounded-xl border-2 border-[#1D332C] p-4 ${
                    selectedAnswer === question.answer
                      ? "bg-[#D9E9E4]"
                      : "bg-[#E0D2C9]"
                  }`}
                >
                  <p className="font-black">
                    {selectedAnswer === question.answer
                      ? "Correct! Excellent sentence work. 🎉"
                      : `The correct answer is: ${question.answer}`}
                  </p>

                  <p className="mt-2 font-semibold text-[#5D6965]">
                    {question.explanation}
                  </p>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                {!checked ? (
                  <button
                    type="button"
                    disabled={!selectedAnswer}
                    onClick={checkAnswer}
                    className="rounded-full border-2 border-[#1D332C] bg-[#437868] px-6 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="rounded-full border-2 border-[#1D332C] bg-[#D2B6A5] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
                  >
                    {currentQuestion === practiceQuestions.length - 1
                      ? "See Result"
                      : "Next Question →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-8 text-center">
              <div className="text-7xl">
                {score >= 7 ? "🏆" : score >= 5 ? "🌟" : "💪"}
              </div>

              <h3 className="mt-4 text-3xl font-black">
                Grammar Mission Complete!
              </h3>

              <p className="mt-3 text-xl font-bold text-[#73827D]">
                You answered {score} out of {practiceQuestions.length} questions
                correctly.
              </p>

              <button
                type="button"
                onClick={restartPractice}
                className="mt-6 rounded-full border-2 border-[#1D332C] bg-[#D2B6A5] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
              >
                Try Again
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}