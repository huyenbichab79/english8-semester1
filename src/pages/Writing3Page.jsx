import { useState } from "react";

const orderingTasks = [
  {
    words: [
      "midterm",
      "Teenagers",
      "before",
      "tests",
      "often",
      "pressure",
      "feel",
      ".",
    ],
    answer: "Teenagers often feel pressure before midterm tests.",
  },
  {
    words: [
      "notifications",
      "turned",
      "I",
      "off",
      "could",
      "so",
      "focus",
      "I",
      ".",
    ],
    answer: "I turned off notifications so I could focus.",
  },
  {
    words: [
      "parents",
      "talked",
      "She",
      "her",
      "felt",
      "when",
      "stressed",
      "to",
      ".",
    ],
    answer: "She talked to her parents when she felt stressed.",
  },
];

const combiningTasks = [
  {
    question:
      "I had a lot of homework. I made a study plan.",
    options: [
      "I had a lot of homework, so I made a study plan.",
      "I had a lot of homework, but I made a study plan.",
      "I had a lot of homework, or I made a study plan.",
      "I had a lot of homework, yet I made a study plan.",
    ],
    answer:
      "I had a lot of homework, so I made a study plan.",
    explanation:
      "“So” connects a cause with its result.",
  },
  {
    question:
      "Mai enjoys social media. She limits her screen time.",
    options: [
      "Mai enjoys social media, so she limits her screen time.",
      "Mai enjoys social media, but she limits her screen time.",
      "Mai enjoys social media, for she limits her screen time.",
      "Mai enjoys social media, or she limits her screen time.",
    ],
    answer:
      "Mai enjoys social media, but she limits her screen time.",
    explanation:
      "“But” shows a contrast between the two ideas.",
  },
  {
    question:
      "You can talk to your teacher. You can ask your parents for help.",
    options: [
      "You can talk to your teacher, but you can ask your parents for help.",
      "You can talk to your teacher, so you can ask your parents for help.",
      "You can talk to your teacher, or you can ask your parents for help.",
      "You can talk to your teacher, yet you can ask your parents for help.",
    ],
    answer:
      "You can talk to your teacher, or you can ask your parents for help.",
    explanation:
      "“Or” presents two possible choices.",
  },
  {
    question:
      "Lan felt nervous. She gave a confident presentation.",
    options: [
      "Lan felt nervous, so she gave a confident presentation.",
      "Lan felt nervous, yet she gave a confident presentation.",
      "Lan felt nervous, for she gave a confident presentation.",
      "Lan felt nervous, or she gave a confident presentation.",
    ],
    answer:
      "Lan felt nervous, yet she gave a confident presentation.",
    explanation:
      "“Yet” shows an unexpected contrast.",
  },
];

const sentenceStarters = [
  "Teenagers may feel stressed because ...",
  "One common cause of stress is ...",
  "Another problem is ...",
  "To reduce stress, teenagers should ...",
  "They can also ...",
  "In conclusion, ...",
];

function buildSentence(words) {
  return words
    .join(" ")
    .replace(/\s+([.,!?])/g, "$1");
}

export default function Writing3Page({ onBack }) {
  const [orderingIndex, setOrderingIndex] = useState(0);
  const [chosenWords, setChosenWords] = useState([]);
  const [orderingChecked, setOrderingChecked] = useState(false);
  const [orderingScore, setOrderingScore] = useState(0);

  const [combiningIndex, setCombiningIndex] = useState(0);
  const [selectedCombination, setSelectedCombination] = useState("");
  const [combiningChecked, setCombiningChecked] = useState(false);
  const [combiningScore, setCombiningScore] = useState(0);
  const [combiningFinished, setCombiningFinished] = useState(false);

  const [causeNote, setCauseNote] = useState("");
  const [solutionNote, setSolutionNote] = useState("");
  const [paragraph, setParagraph] = useState("");

  const orderingTask = orderingTasks[orderingIndex];
  const combiningTask = combiningTasks[combiningIndex];

  const availableWords = orderingTask.words.filter(
    (_, index) => !chosenWords.some((item) => item.index === index)
  );

  const currentSentence = buildSentence(
    chosenWords.map((item) => item.word)
  );

  const wordCount = paragraph.trim()
    ? paragraph.trim().split(/\s+/).length
    : 0;

  const wordCountMessage =
    wordCount === 0
      ? "Start writing your paragraph."
      : wordCount < 80
        ? `${80 - wordCount} more words to reach the target.`
        : wordCount <= 100
          ? "Excellent! Your paragraph is within the target."
          : `${wordCount - 100} words over the target.`;

  const chooseWord = (word, originalIndex) => {
    if (orderingChecked) return;

    setChosenWords((previousWords) => [
      ...previousWords,
      { word, index: originalIndex },
    ]);
  };

  const removeLastWord = () => {
    if (orderingChecked) return;

    setChosenWords((previousWords) =>
      previousWords.slice(0, -1)
    );
  };

  const resetOrderingTask = () => {
    setChosenWords([]);
    setOrderingChecked(false);
  };

  const checkOrdering = () => {
    if (chosenWords.length !== orderingTask.words.length) return;

    if (currentSentence === orderingTask.answer) {
      setOrderingScore((previousScore) => previousScore + 1);
    }

    setOrderingChecked(true);
  };

  const nextOrderingTask = () => {
    if (orderingIndex === orderingTasks.length - 1) {
      setOrderingIndex(0);
      setOrderingScore(0);
    } else {
      setOrderingIndex((previousIndex) => previousIndex + 1);
    }

    setChosenWords([]);
    setOrderingChecked(false);
  };

  const checkCombination = () => {
    if (!selectedCombination || combiningChecked) return;

    if (selectedCombination === combiningTask.answer) {
      setCombiningScore((previousScore) => previousScore + 1);
    }

    setCombiningChecked(true);
  };

  const nextCombination = () => {
    if (combiningIndex === combiningTasks.length - 1) {
      setCombiningFinished(true);
      return;
    }

    setCombiningIndex((previousIndex) => previousIndex + 1);
    setSelectedCombination("");
    setCombiningChecked(false);
  };

  const restartCombining = () => {
    setCombiningIndex(0);
    setSelectedCombination("");
    setCombiningChecked(false);
    setCombiningScore(0);
    setCombiningFinished(false);
  };

  const clearWriting = () => {
    setCauseNote("");
    setSolutionNote("");
    setParagraph("");
  };

  return (
    <main className="min-h-screen bg-[#EDE4DE] px-4 py-6 text-[#1D332C]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border-2 border-[#1D332C] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 3
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2rem] border-2 border-[#1D332C] bg-[#D2B6A5] p-7 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-[#1D332C] bg-[#BEDBD2]" />
          <div className="absolute bottom-5 right-12 rotate-12 text-7xl">
            ✍️
          </div>

          <div className="relative max-w-3xl">
            <span className="inline-block border-2 border-[#1D332C] bg-[#B37A56] px-4 py-2 text-sm font-black tracking-[0.2em] text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              WRITING SPACE
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Plan. Connect. Write.
            </h1>

            <p className="mt-4 text-lg font-bold">
              Build clear sentences and write a meaningful paragraph about
              teenage stress.
            </p>
          </div>
        </header>

        <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-[#BEDBD2] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                STEP 1 · WORD ORDER
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Build the Sentence
              </h2>
            </div>

            <div className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-2 font-black">
              Score: {orderingScore}/{orderingTasks.length}
            </div>
          </div>

          <p className="mt-5 font-bold text-[#5D6965]">
            Click the words in the correct order.
          </p>

          <div className="mt-6 min-h-24 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-5">
            <p className="text-xl font-black">
              {currentSentence || "Your sentence will appear here ..."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {orderingTask.words.map((word, index) => {
              const isUsed = chosenWords.some(
                (item) => item.index === index
              );

              return (
                <button
                  key={`${word}-${index}`}
                  type="button"
                  disabled={isUsed || orderingChecked}
                  onClick={() => chooseWord(word, index)}
                  className="rounded-xl border-2 border-[#1D332C] bg-[#E0D2C9] px-4 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default disabled:opacity-25"
                >
                  {word}
                </button>
              );
            })}
          </div>

          {orderingChecked && (
            <div
              className={`mt-6 rounded-xl border-2 border-[#1D332C] p-4 ${
                currentSentence === orderingTask.answer
                  ? "bg-[#BEDBD2]"
                  : "bg-[#D2B6A5]"
              }`}
            >
              <p className="font-black">
                {currentSentence === orderingTask.answer
                  ? "Correct! Excellent word order. 🎉"
                  : "The sentence needs another look."}
              </p>

              <p className="mt-2 font-semibold">
                Correct sentence: {orderingTask.answer}
              </p>
            </div>
          )}

          <div className="mt-7 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={removeLastWord}
              disabled={chosenWords.length === 0 || orderingChecked}
              className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-3 font-black disabled:opacity-40"
            >
              Undo
            </button>

            <button
              type="button"
              onClick={resetOrderingTask}
              className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-3 font-black"
            >
              Reset
            </button>

            {!orderingChecked ? (
              <button
                type="button"
                onClick={checkOrdering}
                disabled={
                  chosenWords.length !== orderingTask.words.length
                }
                className="rounded-full border-2 border-[#1D332C] bg-[#B37A56] px-6 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check Sentence
              </button>
            ) : (
              <button
                type="button"
                onClick={nextOrderingTask}
                className="rounded-full border-2 border-[#1D332C] bg-[#BEDBD2] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
              >
                Next Sentence →
              </button>
            )}
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1D332C] bg-[#BF977D] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                STEP 2 · COMPOUND SENTENCES
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Connect the Ideas
              </h2>
            </div>

            <div className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-2 font-black">
              Score: {combiningScore}/{combiningTasks.length}
            </div>
          </div>

          {!combiningFinished ? (
            <div className="mt-7 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6">
              <span className="rounded-full bg-[#1D332C] px-4 py-2 text-sm font-black text-white">
                QUESTION {combiningIndex + 1}
              </span>

              <h3 className="mt-6 text-xl font-black md:text-2xl">
                {combiningTask.question}
              </h3>

              <div className="mt-6 grid gap-4">
                {combiningTask.options.map((option) => {
                  const isSelected =
                    selectedCombination === option;
                  const isCorrect =
                    combiningChecked &&
                    option === combiningTask.answer;
                  const isWrong =
                    combiningChecked &&
                    isSelected &&
                    option !== combiningTask.answer;

                  let style = "bg-white";

                  if (isSelected) style = "bg-[#E0D2C9]";
                  if (isCorrect) style = "bg-[#BEDBD2]";
                  if (isWrong) style = "bg-[#D2B6A5]";

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={combiningChecked}
                      onClick={() =>
                        setSelectedCombination(option)
                      }
                      className={`rounded-xl border-2 border-[#1D332C] p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${style}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {combiningChecked && (
                <div
                  className={`mt-6 rounded-xl border-2 border-[#1D332C] p-4 ${
                    selectedCombination === combiningTask.answer
                      ? "bg-[#D9E9E4]"
                      : "bg-[#E0D2C9]"
                  }`}
                >
                  <p className="font-black">
                    {selectedCombination === combiningTask.answer
                      ? "Correct! The ideas are connected clearly. 🎉"
                      : `Correct answer: ${combiningTask.answer}`}
                  </p>

                  <p className="mt-2 font-semibold">
                    {combiningTask.explanation}
                  </p>
                </div>
              )}

              <div className="mt-7 flex justify-end">
                {!combiningChecked ? (
                  <button
                    type="button"
                    disabled={!selectedCombination}
                    onClick={checkCombination}
                    className="rounded-full border-2 border-[#1D332C] bg-[#BEDBD2] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextCombination}
                    className="rounded-full border-2 border-[#1D332C] bg-[#D2B6A5] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                  >
                    {combiningIndex === combiningTasks.length - 1
                      ? "See Result"
                      : "Next Question →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-8 text-center">
              <div className="text-7xl">
                {combiningScore === 4 ? "🏆" : "🌟"}
              </div>

              <h3 className="mt-4 text-3xl font-black">
                Sentence Mission Complete!
              </h3>

              <p className="mt-3 text-xl font-bold">
                You answered {combiningScore} out of 4 questions correctly.
              </p>

              <button
                type="button"
                onClick={restartCombining}
                className="mt-6 rounded-full border-2 border-[#1D332C] bg-[#BEDBD2] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
              >
                Try Again
              </button>
            </div>
          )}
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1D332C] bg-[#BEDBD2] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <p className="font-black tracking-[0.2em]">
            STEP 3 · GUIDED PARAGRAPH
          </p>

          <h2 className="mt-2 text-3xl font-black">
            Teen Stress: Causes and Solutions
          </h2>

          <p className="mt-3 max-w-3xl font-bold text-[#5D6965]">
            Write an 80–100 word paragraph about the causes of teenage
            stress and useful ways to reduce it.
          </p>

          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            <div className="space-y-5">
              <label className="block rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-5">
                <span className="font-black">
                  1. What causes teenage stress?
                </span>

                <textarea
                  value={causeNote}
                  onChange={(event) =>
                    setCauseNote(event.target.value)
                  }
                  rows="4"
                  placeholder="Examples: schoolwork, tests, peer pressure, too much screen time ..."
                  className="mt-3 w-full resize-none rounded-xl border-2 border-[#1D332C] p-4 font-semibold outline-none focus:ring-4 focus:ring-[#BEDBD2]"
                />
              </label>

              <label className="block rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-5">
                <span className="font-black">
                  2. What solutions can help?
                </span>

                <textarea
                  value={solutionNote}
                  onChange={(event) =>
                    setSolutionNote(event.target.value)
                  }
                  rows="4"
                  placeholder="Examples: make a plan, take breaks, exercise, talk to an adult ..."
                  className="mt-3 w-full resize-none rounded-xl border-2 border-[#1D332C] p-4 font-semibold outline-none focus:ring-4 focus:ring-[#D2B6A5]"
                />
              </label>
            </div>

            <aside className="rounded-[1.5rem] border-2 border-[#1D332C] bg-[#E0D2C9] p-5">
              <p className="font-black tracking-[0.2em]">
                SENTENCE STARTERS
              </p>

              <div className="mt-5 space-y-3">
                {sentenceStarters.map((starter) => (
                  <div
                    key={starter}
                    className="rounded-xl border-2 border-[#1D332C] bg-white p-3 font-bold"
                  >
                    {starter}
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <label className="mt-7 block rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xl font-black">
                Write your paragraph
              </span>

              <span
                className={`rounded-full border-2 border-[#1D332C] px-4 py-2 font-black ${
                  wordCount >= 80 && wordCount <= 100
                    ? "bg-[#BEDBD2]"
                    : "bg-[#D2B6A5]"
                }`}
              >
                {wordCount}/100 words
              </span>
            </div>

            <textarea
              value={paragraph}
              onChange={(event) =>
                setParagraph(event.target.value)
              }
              rows="10"
              placeholder="Teenagers may feel stressed because ..."
              className="mt-4 w-full resize-none rounded-xl border-2 border-[#1D332C] p-5 text-lg font-semibold leading-8 outline-none focus:ring-4 focus:ring-[#D2B6A5]"
            />

            <p className="mt-3 font-black">{wordCountMessage}</p>
          </label>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={clearWriting}
              className="rounded-full border-2 border-[#1D332C] bg-white px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
            >
              Clear Writing
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}