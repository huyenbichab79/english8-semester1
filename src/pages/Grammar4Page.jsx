import { useState } from "react";

const grammarSections = [
  {
    id: "yesno",
    number: "01",
    icon: "❓",
    title: "Yes / No Questions",
    description: "Questions that can be answered with Yes or No.",
    background: "bg-[#C7A48E]",
  },
  {
    id: "wh",
    number: "02",
    icon: "🔎",
    title: "Wh-Questions",
    description: "Questions used to ask for specific information.",
    background: "bg-[#3E8973]",
  },
  {
    id: "nouns",
    number: "03",
    icon: "🧺",
    title: "Countable & Uncountable Nouns",
    description: "Learn how to use nouns and quantity words correctly.",
    background: "bg-[#C7A38C]",
  },
];

const whWords = [
  {
    word: "Who",
    use: "asks about people",
    example: "Who plays the gong?",
  },
  {
    word: "What",
    use: "asks about things or information",
    example: "What is this costume made of?",
  },
  {
    word: "Which",
    use: "asks about a choice",
    example: "Which ethnic group do you want to learn about?",
  },
  {
    word: "Whose",
    use: "asks about possession",
    example: "Whose flute is this?",
  },
  {
    word: "When",
    use: "asks about time",
    example: "When does the festival begin?",
  },
  {
    word: "Where",
    use: "asks about places",
    example: "Where do the Tay people live?",
  },
  {
    word: "Why",
    use: "asks about reasons",
    example: "Why do people preserve traditional customs?",
  },
  {
    word: "How",
    use: "asks about manner or condition",
    example: "How do people enter a stilt house?",
  },
];

const pluralRules = [
  {
    rule: "Add -s",
    examples: "costume → costumes, field → fields",
  },
  {
    rule: "Add -es",
    examples: "dish → dishes, bus → buses",
  },
  {
    rule: "Change -y to -ies",
    examples: "family → families, activity → activities",
  },
  {
    rule: "Change -f / -fe to -ves",
    examples: "leaf → leaves, knife → knives",
  },
  {
    rule: "Irregular forms",
    examples: "child → children, person → people",
  },
  {
    rule: "No change",
    examples: "sheep → sheep, fish → fish",
  },
];

const practiceQuestions = [
  {
    question: "Choose the correct Yes/No question.",
    options: [
      "Do the Thai people live in stilt houses?",
      "Does the Thai people live in stilt houses?",
      "Are the Thai people live in stilt houses?",
      "Did the Thai people lives in stilt houses?",
    ],
    answer: "Do the Thai people live in stilt houses?",
    explanation:
      "Use Do + plural subject + base verb in the present simple.",
  },
  {
    question: "Choose the correct short answer: Are they minority people?",
    options: ["Yes, they do.", "Yes, they are.", "Yes, they is.", "Yes, they were."],
    answer: "Yes, they are.",
    explanation:
      "The question begins with Are, so the answer also uses are.",
  },
  {
    question: "Choose the correct question word: ______ do the Dao live?",
    options: ["Who", "Where", "When", "Whose"],
    answer: "Where",
    explanation: "Where is used to ask about places.",
  },
  {
    question:
      "Choose the correct question word: ______ costume do you prefer, the red one or the blue one?",
    options: ["Which", "Who", "Why", "How"],
    answer: "Which",
    explanation: "Which is used when choosing between options.",
  },
  {
    question:
      "Choose the correct question word: ______ do people preserve traditional customs?",
    options: ["Why", "Where", "Whose", "When"],
    answer: "Why",
    explanation: "Why is used to ask for a reason.",
  },
  {
    question: "Which noun is uncountable?",
    options: ["costume", "village", "information", "instrument"],
    answer: "information",
    explanation:
      "Information is uncountable and normally has no plural form.",
  },
  {
    question: "Choose the correct phrase.",
    options: [
      "many rice",
      "a few rice",
      "some rice",
      "two rices",
    ],
    answer: "some rice",
    explanation:
      "Rice is uncountable, so we can use some before it.",
  },
  {
    question: "Choose the correct plural form of “leaf”.",
    options: ["leafs", "leafes", "leaves", "leaf"],
    answer: "leaves",
    explanation:
      "Many nouns ending in -f change to -ves in the plural.",
  },
  {
    question: "Choose the correct plural form of “child”.",
    options: ["childs", "childes", "childrens", "children"],
    answer: "children",
    explanation: "Children is the irregular plural form of child.",
  },
  {
    question: "Choose the correct sentence.",
    options: [
      "There are much information about ethnic groups.",
      "There is many information about ethnic groups.",
      "There is a lot of information about ethnic groups.",
      "There are an information about ethnic groups.",
    ],
    answer: "There is a lot of information about ethnic groups.",
    explanation:
      "Information is uncountable, so use is and a lot of.",
  },
];

export default function Grammar4Page({ onBack, onComplete }) {
  const [activeSection, setActiveSection] = useState("yesno");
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
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#1D332C]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border-2 border-[#1D332C] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 4
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2rem] border-2 border-[#1D332C] bg-[#2C4D43] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="absolute -right-12 -top-12 h-48 w-48 rotate-45 border-2 border-[#1D332C] bg-[#8CC6B5]" />

          <div className="absolute bottom-5 right-12 text-7xl">
            📚
          </div>

          <div className="relative max-w-3xl">
            <span className="inline-block border-2 border-white bg-[#C7A38C] px-4 py-2 text-sm font-black tracking-[0.2em] text-[#1D332C] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              GRAMMAR WORKSHOP
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Ask Clearly. Use Nouns Correctly.
            </h1>

            <p className="mt-4 text-lg font-bold text-[#F6F9F8]">
              Review questions, noun types, and plural forms through clear
              examples and short challenges.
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
                className={`rounded-[1.5rem] border-2 border-[#1D332C] p-5 text-left transition hover:-translate-y-1 ${
                  isActive
                    ? `${section.background} shadow-[0_12px_28px_rgba(62,93,90,0.10)]`
                    : "bg-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-black tracking-[0.2em]">
                    {section.number}
                  </span>

                  <span className="text-4xl">{section.icon}</span>
                </div>

                <h2 className="mt-5 text-2xl font-black">
                  {section.title}
                </h2>

                <p className="mt-2 font-bold text-[#5D6965]">
                  {section.description}
                </p>
              </button>
            );
          })}
        </section>

        {activeSection === "yesno" && (
          <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-[#C7A48E] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <p className="font-black tracking-[0.2em]">
              YES / NO QUESTIONS
            </p>

            <h2 className="mt-2 text-3xl font-black">
              Question Structures
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6">
                <p className="text-sm font-black tracking-[0.2em]">
                  WITH AUXILIARY VERBS
                </p>

                <div className="mt-4 rounded-xl bg-[#2C4D43] p-5 text-lg font-black text-white">
                  Do / Does / Did / Will + subject + verb?
                </div>

                <div className="mt-5 space-y-3 font-bold">
                  <p>Do they live in stilt houses?</p>
                  <p>Does she wear a traditional costume?</p>
                  <p>Did they visit the open-air market?</p>
                </div>
              </article>

              <article className="rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6">
                <p className="text-sm font-black tracking-[0.2em]">
                  WITH THE VERB BE
                </p>

                <div className="mt-4 rounded-xl bg-[#3E8973] p-5 text-lg font-black text-white">
                  Is / Am / Are / Was / Were + subject ...?
                </div>

                <div className="mt-5 space-y-3 font-bold">
                  <p>Is this a communal house?</p>
                  <p>Are they members of the Thai ethnic group?</p>
                  <p>Were they at the festival?</p>
                </div>
              </article>
            </div>

            <div className="mt-6 rounded-[1.5rem] border-2 border-[#1D332C] bg-[#F0E9E5] p-6">
              <p className="font-black">Short answers</p>
              <p className="mt-3 font-bold">
                Yes, they do. / No, they do not.
              </p>
              <p className="mt-2 font-bold">
                Yes, she is. / No, she is not.
              </p>
            </div>
          </section>
        )}

        {activeSection === "wh" && (
          <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-[#3E8973] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <p className="font-black tracking-[0.2em] text-white">
              WH-QUESTIONS
            </p>

            <h2 className="mt-2 text-3xl font-black text-white">
              Ask for Specific Information
            </h2>

            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {whWords.map((item) => (
                <article
                  key={item.word}
                  className="rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-5 shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                >
                  <h3 className="text-3xl font-black text-[#BE957A]">
                    {item.word}
                  </h3>

                  <p className="mt-2 font-bold text-[#73827D]">
                    {item.use}
                  </p>

                  <p className="mt-4 border-t-2 border-[#1D332C] pt-4 font-black">
                    {item.example}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeSection === "nouns" && (
          <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-[#C7A38C] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
            <p className="font-black tracking-[0.2em]">
              NOUNS
            </p>

            <h2 className="mt-2 text-3xl font-black">
              Countable and Uncountable Nouns
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6">
                <span className="rounded-full bg-[#C7A48E] px-4 py-2 font-black">
                  COUNTABLE
                </span>

                <p className="mt-5 font-bold">
                  These nouns can be counted and have singular and plural
                  forms.
                </p>

                <div className="mt-5 space-y-3 rounded-xl bg-[#F0E9E5] p-5 font-black">
                  <p>a costume</p>
                  <p>two villages</p>
                  <p>many instruments</p>
                  <p>a few fields</p>
                </div>
              </article>

              <article className="rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6">
                <span className="rounded-full bg-[#3E8973] px-4 py-2 font-black text-white">
                  UNCOUNTABLE
                </span>

                <p className="mt-5 font-bold">
                  These nouns are not normally counted and do not usually
                  have plural forms.
                </p>

                <div className="mt-5 space-y-3 rounded-xl bg-[#E8F0EE] p-5 font-black">
                  <p>some rice</p>
                  <p>much information</p>
                  <p>a little water</p>
                  <p>a lot of soil</p>
                </div>
              </article>
            </div>

            <h3 className="mt-9 text-2xl font-black">
              Plural Noun Rules
            </h3>

            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pluralRules.map((item) => (
                <article
                  key={item.rule}
                  className="rounded-xl border-2 border-[#1D332C] bg-white p-5 shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                >
                  <p className="text-xl font-black text-[#8CC6B5]">
                    {item.rule}
                  </p>

                  <p className="mt-3 font-bold text-[#5D6965]">
                    {item.examples}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 rounded-[2rem] border-2 border-[#1D332C] bg-[#8CC6B5] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                GRAMMAR CHALLENGE
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Choose the Correct Answer
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#1D332C]">
              Score: {score}/{practiceQuestions.length}
            </div>
          </div>

          {!finished ? (
            <div className="mt-7 rounded-[1.5rem] border-2 border-white bg-[#2C4D43] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-[#BE957A] px-4 py-2 text-sm font-black">
                  QUESTION {currentQuestion + 1}
                </span>

                <span className="font-black text-[#C7A38C]">
                  {currentQuestion + 1}/{practiceQuestions.length}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-black leading-relaxed md:text-2xl">
                {question.question}
              </h3>

              <div className="mt-7 grid gap-4">
                {question.options.map((option) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect =
                    checked && option === question.answer;
                  const isWrong =
                    checked &&
                    isSelected &&
                    option !== question.answer;

                  let optionStyle =
                    "bg-white text-[#1D332C] hover:bg-[#F0E9E5]";

                  if (isSelected) {
                    optionStyle = "bg-[#C7A38C] text-[#1D332C]";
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
                      className={`rounded-xl border-2 border-white p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                    >
                      {option}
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
                      ? "Correct! Excellent grammar work. 🎉"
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
                    className="rounded-full border-2 border-white bg-[#BE957A] px-7 py-3 font-black transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="rounded-full border-2 border-white bg-[#C7A38C] px-7 py-3 font-black text-[#1D332C] transition hover:-translate-y-1"
                  >
                    {currentQuestion === practiceQuestions.length - 1
                      ? "See Result"
                      : "Next Question →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 rounded-[1.5rem] border-2 border-white bg-white p-8 text-center text-[#1D332C]">
              <div className="text-7xl">
                {score >= 9 ? "🏆" : score >= 7 ? "🌟" : "💪"}
              </div>

              <h3 className="mt-5 text-3xl font-black">
                Grammar Challenge Complete!
              </h3>

              <p className="mt-3 text-xl font-bold text-[#5D6965]">
                You answered {score} out of {practiceQuestions.length} questions
                correctly.
              </p>

              <button
                type="button"
                onClick={restartPractice}
                className="mt-7 rounded-full border-2 border-[#1D332C] bg-[#C7A48E] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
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