import { useState } from "react";

const grammarSections = [
  {
    id: "a-an",
    title: "A / An",
    subtitle: "Indefinite articles",
    icon: "🅰️",
    background: "bg-[#B57E5A]",
  },
  {
    id: "the",
    title: "The",
    subtitle: "Definite article",
    icon: "🎯",
    background: "bg-[#B57E5A]",
  },
  {
    id: "zero",
    title: "No Article",
    subtitle: "Zero article",
    icon: "⭕",
    background: "bg-[#3E8B74]",
  },
];

const practiceQuestions = [
  {
    question: "My mother bought ______ umbrella for the trip.",
    options: ["a", "an", "the", "no article"],
    answer: "an",
    explanation:
      "Use “an” before a word beginning with a vowel sound.",
  },
  {
    question: "There is ______ lantern beside the front door.",
    options: ["a", "an", "the", "no article"],
    answer: "a",
    explanation:
      "Lantern begins with a consonant sound, so we use “a”.",
  },
  {
    question: "We waited for ______ hour before the ceremony began.",
    options: ["a", "an", "the", "no article"],
    answer: "an",
    explanation:
      "The letter h in “hour” is silent, so the word begins with a vowel sound.",
  },
  {
    question:
      "My uncle is ______ artist who makes decorative items.",
    options: ["a", "an", "the", "no article"],
    answer: "an",
    explanation:
      "Artist begins with a vowel sound, so we use “an”.",
  },
  {
    question:
      "Please close ______ window near the family altar.",
    options: ["a", "an", "the", "no article"],
    answer: "the",
    explanation:
      "Use “the” because the speaker means one specific window.",
  },
  {
    question:
      "This is ______ first time I have watched a lion dance.",
    options: ["a", "an", "the", "no article"],
    answer: "the",
    explanation:
      "Use “the” before ordinal numbers such as first, second, and third.",
  },
  {
    question:
      "______ Sun is important to life on Earth.",
    options: ["A", "An", "The", "No article"],
    answer: "The",
    explanation:
      "Use “the” before something considered unique.",
  },
  {
    question:
      "Our cousins usually go to ______ school by bus.",
    options: ["a", "an", "the", "no article"],
    answer: "no article",
    explanation:
      "We normally use no article in the phrase “go to school”.",
  },
  {
    question:
      "My family has ______ dinner together every evening.",
    options: ["a", "an", "the", "no article"],
    answer: "no article",
    explanation:
      "Meal names such as breakfast, lunch, and dinner usually take no article.",
  },
  {
    question:
      "They travelled to ______ Philippines during the holiday.",
    options: ["a", "an", "the", "no article"],
    answer: "the",
    explanation:
      "Use “the” with country names that are plural, such as the Philippines.",
  },
];

export default function Grammar5Page({ onBack, onComplete }) {
  const [activeSection, setActiveSection] = useState("a-an");

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [progressSaved, setProgressSaved] = useState(false);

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
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#3B2B21]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border-2 border-[#644938] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 5
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2.5rem] border-2 border-[#644938] bg-gradient-to-br from-[#51B194] via-[#8DC7B6] to-[#3F7061] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-11">
          <div className="absolute -right-10 -top-14 text-[11rem] opacity-20">
            📘
          </div>

          <div className="absolute bottom-6 right-10 hidden text-7xl md:block">
            🏮
          </div>

          <div className="relative max-w-4xl">
            <span className="inline-block rounded-full border-2 border-white bg-[#B57E5A] px-5 py-2 text-sm font-black tracking-[0.18em] text-[#3F7061]">
              UNIT 5 GRAMMAR
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              A, An, The
              <span className="block text-[#D8BFAF]">
                or No Article?
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-[#F6F9F8]">
              Learn how to choose the correct article before nouns through
              simple rules, clear examples, and short practice questions.
            </p>
          </div>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {grammarSections.map((section) => {
            const isActive = activeSection === section.id;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className={`rounded-[2rem] border-2 border-[#644938] p-6 text-left transition hover:-translate-y-1 ${
                  isActive
                    ? `${section.background} shadow-[0_12px_28px_rgba(62,93,90,0.10)]`
                    : "bg-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-black">
                      {section.title}
                    </h2>

                    <p className="mt-2 font-bold opacity-80">
                      {section.subtitle}
                    </p>
                  </div>

                  <span className="text-5xl">{section.icon}</span>
                </div>
              </button>
            );
          })}
        </section>

        {activeSection === "a-an" && (
          <section className="mt-10 rounded-[2.5rem] border-2 border-[#644938] bg-[#B57E5A] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <p className="font-black tracking-[0.18em]">
              INDEFINITE ARTICLES
            </p>

            <h2 className="mt-2 text-4xl font-black">
              When do we use A or An?
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <div className="flex items-center gap-4">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[#B17651] text-3xl font-black text-white">
                    A
                  </span>

                  <h3 className="text-2xl font-black">
                    Before a consonant sound
                  </h3>
                </div>

                <div className="mt-6 space-y-3 rounded-2xl bg-[#F9F7F6] p-5 font-bold">
                  <p>• a lantern</p>
                  <p>• a festival</p>
                  <p>• a university</p>
                  <p>• a useful tradition</p>
                </div>

                <p className="mt-5 font-bold text-[#5D6965]">
                  Listen to the first sound, not only the first letter.
                </p>
              </article>

              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <div className="flex items-center gap-4">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[#3E8B74] text-3xl font-black text-white">
                    AN
                  </span>

                  <h3 className="text-2xl font-black">
                    Before a vowel sound
                  </h3>
                </div>

                <div className="mt-6 space-y-3 rounded-2xl bg-[#F2F7F5] p-5 font-bold">
                  <p>• an offering</p>
                  <p>• an umbrella</p>
                  <p>• an hour</p>
                  <p>• an interesting festival</p>
                </div>

                <p className="mt-5 font-bold text-[#5D6965]">
                  Use “an” when the following word begins with a vowel sound.
                </p>
              </article>
            </div>

            <div className="mt-6 rounded-[2rem] border-2 border-[#644938] bg-[#D8BFAF] p-6">
              <p className="font-black text-[#644938]">
                Remember
              </p>

              <p className="mt-2 text-lg font-bold">
                Use a or an only before a singular countable noun.
              </p>
            </div>
          </section>
        )}

        {activeSection === "the" && (
          <section className="mt-10 rounded-[2.5rem] border-2 border-[#644938] bg-[#B57E5A] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <p className="font-black tracking-[0.18em]">
              DEFINITE ARTICLE
            </p>

            <h2 className="mt-2 text-4xl font-black">
              When do we use The?
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black text-[#B17651]">
                  A specific person or thing
                </h3>

                <p className="mt-4 font-bold leading-7 text-[#5D6965]">
                  Use “the” when both the speaker and listener know which
                  person or thing is being discussed.
                </p>

                <div className="mt-5 rounded-2xl bg-[#F9F7F6] p-5 font-black">
                  Please open the door near the altar.
                </div>
              </article>

              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black text-[#B17651]">
                  Something unique
                </h3>

                <p className="mt-4 font-bold leading-7 text-[#5D6965]">
                  Use “the” before things considered one of a kind.
                </p>

                <div className="mt-5 rounded-2xl bg-[#F9F7F6] p-5 font-black">
                  the Sun • the Moon • the Earth
                </div>
              </article>

              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black text-[#51B194]">
                  Ordinal and superlative words
                </h3>

                <div className="mt-5 space-y-3 rounded-2xl bg-[#F6F9F8] p-5 font-black">
                  <p>• the first day</p>
                  <p>• the second ceremony</p>
                  <p>• the best performance</p>
                  <p>• the most beautiful lantern</p>
                </div>
              </article>

              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black text-[#51B194]">
                  Some geographical names
                </h3>

                <div className="mt-5 space-y-3 rounded-2xl bg-[#F6F9F8] p-5 font-black">
                  <p>• the Pacific Ocean</p>
                  <p>• the United States</p>
                  <p>• the Philippines</p>
                  <p>• the Alps</p>
                </div>
              </article>
            </div>
          </section>
        )}

        {activeSection === "zero" && (
          <section className="mt-10 rounded-[2.5rem] border-2 border-[#644938] bg-[#3E8B74] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <p className="font-black tracking-[0.18em] text-white">
              ZERO ARTICLE
            </p>

            <h2 className="mt-2 text-4xl font-black text-white">
              When do we use no article?
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black">
                  Countries, cities and continents
                </h3>

                <div className="mt-5 space-y-3 rounded-2xl bg-[#F2F7F5] p-5 font-bold">
                  <p>• Viet Nam</p>
                  <p>• Japan</p>
                  <p>• Ha Noi</p>
                  <p>• Asia</p>
                </div>
              </article>

              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black">
                  Meals in a general meaning
                </h3>

                <div className="mt-5 space-y-3 rounded-2xl bg-[#F2F7F5] p-5 font-bold">
                  <p>• have breakfast</p>
                  <p>• eat lunch</p>
                  <p>• prepare dinner</p>
                </div>
              </article>

              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black">
                  General plural or uncountable nouns
                </h3>

                <div className="mt-5 space-y-3 rounded-2xl bg-[#F2F7F5] p-5 font-bold">
                  <p>• Children enjoy festivals.</p>
                  <p>• Rice is important at Tet.</p>
                  <p>• Music brings people together.</p>
                </div>
              </article>

              <article className="rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <h3 className="text-2xl font-black">
                  Common fixed expressions
                </h3>

                <div className="mt-5 space-y-3 rounded-2xl bg-[#F2F7F5] p-5 font-bold">
                  <p>• go home</p>
                  <p>• go to school</p>
                  <p>• by bus</p>
                  <p>• watch television</p>
                </div>
              </article>
            </div>
          </section>
        )}

        <section className="mt-12 rounded-[2.5rem] border-2 border-[#644938] bg-[#644938] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.18em]">
                ARTICLE PRACTICE
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Choose the Correct Article
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#644938]">
              Score: {score}/{practiceQuestions.length}
            </div>
          </div>

          {!finished ? (
            <div className="mt-7 rounded-[2rem] border-2 border-white bg-[#3B2B21] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-[#B57E5A] px-4 py-2 text-sm font-black">
                  QUESTION {currentQuestion + 1}
                </span>

                <span className="font-black text-[#D8BFAF]">
                  {currentQuestion + 1}/{practiceQuestions.length}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-black leading-relaxed md:text-2xl">
                {question.question}
              </h3>

              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {question.options.map((option) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect =
                    checked && option === question.answer;
                  const isWrong =
                    checked &&
                    isSelected &&
                    option !== question.answer;

                  let optionStyle =
                    "bg-white text-[#3B2B21] hover:bg-[#F9F7F6]";

                  if (isSelected) {
                    optionStyle = "bg-[#B57E5A] text-[#3B2B21]";
                  }

                  if (isCorrect) {
                    optionStyle = "bg-[#BEDBD2] text-[#3B2B21]";
                  }

                  if (isWrong) {
                    optionStyle = "bg-[#D2B6A5] text-[#3B2B21]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={checked}
                      onClick={() => setSelectedAnswer(option)}
                      className={`rounded-2xl border-2 border-white p-4 text-left text-lg font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                    >
                      {option}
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
                      ? "Correct! Great grammar work. 🎉"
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
                    {currentQuestion === practiceQuestions.length - 1
                      ? "See Result"
                      : "Next Question →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 rounded-[2rem] border-2 border-white bg-white p-8 text-center text-[#3B2B21]">
              <div className="text-7xl">
                {score >= 9 ? "🏆" : score >= 7 ? "🌟" : "💪"}
              </div>

              <h3 className="mt-5 text-3xl font-black">
                Grammar Practice Complete!
              </h3>

              <p className="mt-3 text-xl font-bold text-[#5D6965]">
                You answered {score} out of {practiceQuestions.length} questions
                correctly.
              </p>

              <button
                type="button"
                onClick={restartPractice}
                className="mt-7 rounded-full border-2 border-[#644938] bg-[#B57E5A] px-7 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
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