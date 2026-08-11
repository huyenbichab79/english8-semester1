import { useState } from "react";

const grammarSections = [
  {
    id: "future",
    title: "Future Simple",
    subtitle: "Will and won’t",
    symbol: "01",
  },
  {
    id: "conditional",
    title: "First Conditional",
    subtitle: "If + present, will + verb",
    symbol: "02",
  },
  {
    id: "unless",
    title: "If and Unless",
    subtitle: "Conditions and results",
    symbol: "03",
  },
];

const practiceQuestions = [
  {
    level: "MEDIUM",
    topic: "FUTURE SIMPLE",
    question:
      "Our class ______ an online workshop next Friday.",
    options: [
      "will join",
      "joins",
      "joined",
      "joining",
    ],
    answer: "will join",
    explanation:
      "Use will + base verb for an activity that will happen in the future.",
  },
  {
    level: "MEDIUM",
    topic: "FUTURE SIMPLE",
    question:
      "Mai ______ at home tomorrow because she has a family trip.",
    options: [
      "won’t stay",
      "doesn’t stayed",
      "not stay",
      "isn’t stay",
    ],
    answer: "won’t stay",
    explanation:
      "The negative form is will not or won’t + base verb.",
  },
  {
    level: "MEDIUM",
    topic: "FUTURE SIMPLE",
    question:
      "______ your brother take part in the craft class?",
    options: [
      "Will",
      "Does",
      "Is",
      "Did",
    ],
    answer: "Will",
    explanation:
      "A future simple question begins with Will + subject + base verb.",
  },
  {
    level: "MEDIUM",
    topic: "FUTURE SIMPLE",
    question:
      "I think online learning ______ more common in the future.",
    options: [
      "will become",
      "becomes",
      "became",
      "becoming",
    ],
    answer: "will become",
    explanation:
      "Use will for a prediction about the future.",
  },
  {
    level: "MEDIUM",
    topic: "FIRST CONDITIONAL",
    question:
      "If Nam exercises regularly, he ______ healthier.",
    options: [
      "will become",
      "become",
      "became",
      "becoming",
    ],
    answer: "will become",
    explanation:
      "The main clause of the first conditional normally uses will + base verb.",
  },
  {
    level: "MEDIUM",
    topic: "FIRST CONDITIONAL",
    question:
      "If the Internet connection ______, we will use mobile data.",
    options: [
      "stops",
      "will stop",
      "stopped",
      "is stopping",
    ],
    answer: "stops",
    explanation:
      "The if-clause uses the present simple, not will.",
  },
  {
    level: "MEDIUM",
    topic: "FIRST CONDITIONAL",
    question:
      "We will visit the local market if the weather ______ fine.",
    options: [
      "is",
      "will be",
      "was",
      "being",
    ],
    answer: "is",
    explanation:
      "Use the present simple after if.",
  },
  {
    level: "MEDIUM",
    topic: "IF AND UNLESS",
    question:
      "You won’t understand the lesson ______ you listen carefully.",
    options: [
      "unless",
      "because",
      "so",
      "although",
    ],
    answer: "unless",
    explanation:
      "Unless means if not. The sentence means: if you do not listen carefully.",
  },
  {
    level: "GOOD",
    topic: "FUTURE SIMPLE",
    question:
      "The box is very heavy. Don’t worry, I ______ you.",
    options: [
      "will help",
      "helped",
      "am helping yesterday",
      "helps",
    ],
    answer: "will help",
    explanation:
      "Use will for a decision made at the moment of speaking.",
  },
  {
    level: "GOOD",
    topic: "FIRST CONDITIONAL",
    question:
      "Choose the correctly written sentence.",
    options: [
      "If she learns independently, she will improve quickly.",
      "If she will learn independently, she improves quickly.",
      "If she learned independently, she will improves quickly.",
      "If she learning independently, she will improve quickly.",
    ],
    answer:
      "If she learns independently, she will improve quickly.",
    explanation:
      "Use present simple in the if-clause and will + base verb in the main clause.",
  },
  {
    level: "GOOD",
    topic: "FIRST CONDITIONAL",
    question:
      "Which sentence is correctly punctuated?",
    options: [
      "We will go dogsledding if the weather is good.",
      "We will go dogsledding, if the weather is good.",
      "If the weather will be good we go dogsledding.",
      "If the weather is good we will goes dogsledding.",
    ],
    answer:
      "We will go dogsledding if the weather is good.",
    explanation:
      "When the main clause comes first, do not place a comma before the if-clause.",
  },
  {
    level: "ADVANCED",
    topic: "IF AND UNLESS",
    question:
      "Choose the sentence with the same meaning: If Linh does not manage her time well, she will miss the lesson.",
    options: [
      "Unless Linh manages her time well, she will miss the lesson.",
      "Unless Linh does not manage her time well, she will miss the lesson.",
      "Unless Linh managed her time well, she misses the lesson.",
      "Unless Linh will manage her time well, she misses the lesson.",
    ],
    answer:
      "Unless Linh manages her time well, she will miss the lesson.",
    explanation:
      "Unless already contains a negative meaning, so do not add not in the unless-clause.",
  },
];

const difficultyStyles = {
  MEDIUM: "bg-[#E8DED7] text-[#5E4535]",
  GOOD: "bg-[#D9E9E4] text-[#366154]",
  ADVANCED: "bg-[#DBEAE6] text-[#376356]",
};

export default function Grammar6Page({ onBack, onComplete }) {
  const [activeSection, setActiveSection] = useState("future");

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

    setCurrentQuestion(
      (previousQuestion) => previousQuestion + 1
    );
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
    <main className="min-h-screen bg-[#F4F1EF] px-4 py-6 text-[#28473E]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-[#DBC5B7] bg-white px-5 py-2 font-semibold text-[#355E52] shadow-sm transition hover:bg-[#EFE7E2]"
        >
          ← Unit 6
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2.25rem] border border-[#CCD2D0] bg-gradient-to-br from-[#345D51] via-[#407263] to-[#66736F] px-7 py-10 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:px-12 md:py-14">
          <div className="absolute right-10 top-8 h-28 w-28 rounded-full border border-white/15" />
          <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-white/5" />

          <div className="relative max-w-4xl">
            <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.2em]">
              UNIT 6 · GRAMMAR
            </span>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Talking About
              <span className="mt-2 block text-[#D8E9E4]">
                Future Possibilities
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[#EDF3F1] md:text-lg">
              Use the future simple and first conditional to describe plans,
              predictions, promises and possible results.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                Future simple
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                First conditional
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                If and unless
              </span>
            </div>
          </div>
        </header>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {grammarSections.map((section) => {
            const isActive = activeSection === section.id;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className={`rounded-[1.75rem] border p-6 text-left transition ${
                  isActive
                    ? "border-[#929F9B] bg-[#D8E9E4] shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                    : "border-[#E1D2C9] bg-white hover:bg-[#F0E9E5]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#74837E]">
                      SECTION {section.symbol}
                    </p>

                    <h2 className="mt-3 text-xl font-semibold">
                      {section.title}
                    </h2>

                    <p className="mt-2 text-sm text-[#6D7B77]">
                      {section.subtitle}
                    </p>
                  </div>

                  <span className="font-serif text-3xl text-[#72807C]">
                    {section.symbol}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        {activeSection === "future" && (
          <section className="mt-10 rounded-[2rem] border border-[#DAC9BE] bg-white p-7 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#768681]">
              FUTURE SIMPLE
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
              Will and Won’t
            </h2>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              <article className="rounded-[1.5rem] bg-[#EFF0F0] p-6">
                <p className="text-sm font-semibold text-[#457B6B]">
                  AFFIRMATIVE
                </p>

                <p className="mt-4 text-lg font-semibold">
                  Subject + will + verb
                </p>

                <div className="mt-5 rounded-xl bg-white p-4 leading-7 text-[#3F7162]">
                  We will explore the village next week.
                </div>
              </article>

              <article className="rounded-[1.5rem] bg-[#EFEAE7] p-6">
                <p className="text-sm font-semibold text-[#64716D]">
                  NEGATIVE
                </p>

                <p className="mt-4 text-lg font-semibold">
                  Subject + won’t + verb
                </p>

                <div className="mt-5 rounded-xl bg-white p-4 leading-7 text-[#3F7162]">
                  She won’t attend the online class tomorrow.
                </div>
              </article>

              <article className="rounded-[1.5rem] bg-[#E8EFED] p-6">
                <p className="text-sm font-semibold text-[#42947B]">
                  QUESTION
                </p>

                <p className="mt-4 text-lg font-semibold">
                  Will + subject + verb?
                </p>

                <div className="mt-5 rounded-xl bg-white p-4 leading-7 text-[#3F7162]">
                  Will they join the tribal dance?
                </div>
              </article>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <article className="rounded-[1.5rem] border border-[#DECEC4] bg-[#F9F7F6] p-6">
                <h3 className="text-lg font-semibold">
                  Common uses
                </h3>

                <div className="mt-5 space-y-4 text-[#56615E]">
                  <p>
                    <strong>Future event:</strong> The workshop will begin
                    tomorrow.
                  </p>

                  <p>
                    <strong>Prediction:</strong> Online learning will become
                    more flexible.
                  </p>

                  <p>
                    <strong>Promise:</strong> I will keep your information
                    private.
                  </p>

                  <p>
                    <strong>Instant decision:</strong> I will help you with
                    the project.
                  </p>
                </div>
              </article>

              <article className="rounded-[1.5rem] border border-[#DECEC4] bg-[#F9F7F6] p-6">
                <h3 className="text-lg font-semibold">
                  Common time signals
                </h3>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    "tomorrow",
                    "soon",
                    "next week",
                    "next month",
                    "in the future",
                    "one day",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-xl bg-[#E8EFED] px-4 py-3 text-center font-medium text-[#427566]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </section>
        )}

        {activeSection === "conditional" && (
          <section className="mt-10 rounded-[2rem] border border-[#DAC9BE] bg-white p-7 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#768681]">
              FIRST CONDITIONAL
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
              A Possible Condition and Result
            </h2>

            <div className="mt-7 rounded-[1.75rem] bg-[#E3F0EC] p-7 text-center">
              <p className="text-sm font-semibold tracking-[0.16em] text-[#63706C]">
                MAIN STRUCTURE
              </p>

              <p className="mt-4 font-serif text-2xl font-semibold text-[#2D5146] md:text-3xl">
                If + present simple, will + base verb
              </p>

              <p className="mt-4 text-[#5B6763]">
                If the weather is warm, we will walk to the village.
              </p>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <article className="rounded-[1.5rem] bg-[#F0ECE9] p-6">
                <p className="text-sm font-semibold text-[#64716D]">
                  IF-CLAUSE FIRST
                </p>

                <p className="mt-4 text-lg font-semibold">
                  Use a comma between the clauses.
                </p>

                <div className="mt-5 rounded-xl bg-white p-4 leading-7 text-[#3F7162]">
                  If students work together, they will finish the task.
                </div>
              </article>

              <article className="rounded-[1.5rem] bg-[#E8EFED] p-6">
                <p className="text-sm font-semibold text-[#3F8C75]">
                  MAIN CLAUSE FIRST
                </p>

                <p className="mt-4 text-lg font-semibold">
                  Do not use a comma.
                </p>

                <div className="mt-5 rounded-xl bg-white p-4 leading-7 text-[#3F7162]">
                  Students will finish the task if they work together.
                </div>
              </article>
            </div>

            <div className="mt-7 rounded-[1.5rem] border border-[#DDCDC3] bg-[#F9F7F6] p-6">
              <h3 className="text-lg font-semibold">
                Important rule
              </h3>

              <p className="mt-3 leading-7 text-[#5A6662]">
                Do not use <strong>will</strong> in the if-clause. Use the
                present simple after <strong>if</strong>.
              </p>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl bg-[#E0EEEA] p-4">
                  <p className="font-semibold text-[#3B685B]">
                    Correct
                  </p>

                  <p className="mt-2">
                    If she studies, she will improve.
                  </p>
                </div>

                <div className="rounded-xl bg-[#EDE4DE] p-4">
                  <p className="font-semibold text-[#8A5C3E]">
                    Incorrect
                  </p>

                  <p className="mt-2">
                    If she will study, she will improve.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === "unless" && (
          <section className="mt-10 rounded-[2rem] border border-[#DAC9BE] bg-white p-7 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#768681]">
              IF AND UNLESS
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
              Two Ways to Express a Condition
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-[1.75rem] bg-[#E5F0ED] p-7">
                <p className="text-sm font-semibold tracking-[0.15em] text-[#3F8C75]">
                  IF
                </p>

                <h3 className="mt-3 text-2xl font-semibold">
                  A normal condition
                </h3>

                <div className="mt-5 rounded-xl bg-white p-5 leading-8 text-[#407263]">
                  If you eat healthy food, you will feel better.
                </div>
              </article>

              <article className="rounded-[1.75rem] bg-[#EEE6E1] p-7">
                <p className="text-sm font-semibold tracking-[0.15em] text-[#64716D]">
                  UNLESS
                </p>

                <h3 className="mt-3 text-2xl font-semibold">
                  The meaning of “if not”
                </h3>

                <div className="mt-5 rounded-xl bg-white p-5 leading-8 text-[#407263]">
                  Unless you eat healthy food, you won’t feel better.
                </div>
              </article>
            </div>

            <div className="mt-7 rounded-[1.5rem] border border-[#DDCDC3] bg-[#F9F7F6] p-6">
              <p className="font-semibold text-[#376356]">
                Equivalent meaning
              </p>

              <div className="mt-5 space-y-3">
                <p className="rounded-xl bg-[#E8EFED] p-4">
                  If you do not practise, you will not improve.
                </p>

                <p className="text-center font-serif text-xl text-[#778682]">
                  =
                </p>

                <p className="rounded-xl bg-[#EEE6E1] p-4">
                  Unless you practise, you will not improve.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[1.5rem] bg-[#E2EEEB] p-6">
              <p className="font-semibold text-[#3E6F60]">
                Remember
              </p>

              <p className="mt-3 leading-7 text-[#3D8972]">
                Do not use another negative word after{" "}
                <strong>unless</strong>. Unless already means{" "}
                <strong>if not</strong>.
              </p>
            </div>
          </section>
        )}

        <section className="mt-12 rounded-[2.25rem] border border-[#CBD1CF] bg-[#E5F0ED] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#66736F]">
                LEVELLED PRACTICE
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Grammar Check
              </h2>
            </div>

            <div className="rounded-full bg-white px-5 py-2 font-semibold text-[#386356]">
              Score: {score}/{practiceQuestions.length}
            </div>
          </div>

          {!finished ? (
            <div className="mt-7 rounded-[1.75rem] bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#EBF1EF] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#63706C]">
                  {question.topic}
                </span>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide ${
                    difficultyStyles[question.level]
                  }`}
                >
                  {question.level}
                </span>

                <span className="text-sm font-semibold text-[#687672]">
                  {currentQuestion + 1}/{practiceQuestions.length}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-semibold leading-8 text-[#2A4C42] md:text-2xl">
                {question.question}
              </h3>

              <div className="mt-7 grid gap-3">
                {question.options.map((option) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect =
                    checked && option === question.answer;
                  const isWrong =
                    checked &&
                    isSelected &&
                    option !== question.answer;

                  let optionStyle =
                    "border-[#DDCDC2] bg-[#F5F2F1] hover:bg-[#EFE7E2]";

                  if (isSelected) {
                    optionStyle =
                      "border-[#9CA7A4] bg-[#D9EAE5]";
                  }

                  if (isCorrect) {
                    optionStyle =
                      "border-[#7ABDA9] bg-[#DBEAE6]";
                  }

                  if (isWrong) {
                    optionStyle =
                      "border-[#C8A58F] bg-[#ECE2DC]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={checked}
                      onClick={() => setSelectedAnswer(option)}
                      className={`rounded-2xl border p-4 text-left font-medium text-[#305449] transition disabled:cursor-default ${optionStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div
                  className={`mt-6 rounded-2xl p-5 ${
                    selectedAnswer === question.answer
                      ? "bg-[#DBEAE6]"
                      : "bg-[#ECE2DC]"
                  }`}
                >
                  <p className="font-semibold">
                    {selectedAnswer === question.answer
                      ? "Correct."
                      : `Correct answer: ${question.answer}`}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#56625E]">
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
                    className="rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="rounded-full bg-[#BE967C] px-7 py-3 font-semibold text-white transition hover:bg-[#B6805D]"
                  >
                    {currentQuestion ===
                    practiceQuestions.length - 1
                      ? "View Result"
                      : "Next Question →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 rounded-[1.75rem] bg-white p-9 text-center">
              <p className="text-sm font-semibold tracking-[0.2em] text-[#717F7B]">
                PRACTICE COMPLETE
              </p>

              <h3 className="mt-4 font-serif text-4xl font-semibold">
                {score}/{practiceQuestions.length}
              </h3>

              <p className="mt-3 text-[#687571]">
                {score >= 10
                  ? "Excellent understanding of future forms and conditions."
                  : score >= 7
                    ? "Good progress. Review the important rules once more."
                    : "Review the three grammar sections and try again."}
              </p>

              <button
                type="button"
                onClick={restartPractice}
                className="mt-7 rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45]"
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