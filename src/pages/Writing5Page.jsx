import { useState } from "react";

const orderingTasks = [
  {
    words: [
      "At",
      "Tet",
      ",",
      "our",
      "family",
      "has",
      "a",
      "special",
      "reunion",
      ".",
    ],
    answer: "At Tet, our family has a special reunion.",
    hint: "Begin with the time phrase “At Tet”.",
  },
  {
    words: [
      "Children",
      "receive",
      "lucky",
      "money",
      "in",
      "red",
      "envelopes",
      ".",
    ],
    answer: "Children receive lucky money in red envelopes.",
    hint: "Begin with the subject “Children”.",
  },
  {
    words: [
      "We",
      "place",
      "fresh",
      "fruit",
      "on",
      "the",
      "family",
      "altar",
      ".",
    ],
    answer: "We place fresh fruit on the family altar.",
    hint: "Use “place” after the subject.",
  },
  {
    words: [
      "The",
      "children",
      "hang",
      "paper",
      "lanterns",
      "in",
      "the",
      "school",
      "yard",
      ".",
    ],
    answer:
      "The children hang paper lanterns in the school yard.",
    hint: "The place phrase comes at the end.",
  },
  {
    words: [
      "According",
      "to",
      "tradition",
      ",",
      "families",
      "visit",
      "their",
      "grandparents",
      ".",
    ],
    answer:
      "According to tradition, families visit their grandparents.",
    hint: "Begin with “According to tradition”.",
  },
  {
    words: [
      "Festival",
      "goers",
      "admire",
      "the",
      "colourful",
      "lion",
      "dance",
      ".",
    ],
    answer:
      "Festival goers admire the colourful lion dance.",
    hint: "Use “Festival goers” as the subject.",
  },
];

const correctionTasks = [
  {
    sentence: "She bought an red lantern for Tet.",
    options: [
      "She bought a red lantern for Tet.",
      "She bought the red lanterns for Tet.",
      "She bought an red lanterns for Tet.",
      "She bought red a lantern for Tet.",
    ],
    answer: "She bought a red lantern for Tet.",
    explanation:
      "Use “a” before “red” because red begins with a consonant sound.",
  },
  {
    sentence: "We travelled to the Viet Nam last year.",
    options: [
      "We travelled to a Viet Nam last year.",
      "We travelled to Viet Nam last year.",
      "We travelled to an Viet Nam last year.",
      "We travelled the Viet Nam last year.",
    ],
    answer: "We travelled to Viet Nam last year.",
    explanation:
      "Do not use “the” before the country name Viet Nam.",
  },
  {
    sentence: "My uncle is a honest man.",
    options: [
      "My uncle is the honest man.",
      "My uncle is an honest man.",
      "My uncle is honest a man.",
      "My uncle is a honesty man.",
    ],
    answer: "My uncle is an honest man.",
    explanation:
      "The h in “honest” is silent, so use “an”.",
  },
  {
    sentence: "They had a dinner at seven o’clock.",
    options: [
      "They had the dinner at seven o’clock.",
      "They had an dinner at seven o’clock.",
      "They had dinner at seven o’clock.",
      "They had a dinners at seven o’clock.",
    ],
    answer: "They had dinner at seven o’clock.",
    explanation:
      "Meal names such as breakfast, lunch, and dinner usually take no article.",
  },
  {
    sentence: "This is a most beautiful decoration in the room.",
    options: [
      "This is an most beautiful decoration in the room.",
      "This is the most beautiful decoration in the room.",
      "This is most a beautiful decoration in the room.",
      "This is a more beautiful decoration in the room.",
    ],
    answer:
      "This is the most beautiful decoration in the room.",
    explanation:
      "Use “the” before a superlative form such as “the most beautiful”.",
  },
  {
    sentence: "He goes to the school by a bus every day.",
    options: [
      "He goes to school by bus every day.",
      "He goes to a school by the bus every day.",
      "He goes school by a bus every day.",
      "He goes to the school by bus every day.",
    ],
    answer: "He goes to school by bus every day.",
    explanation:
      "Use no article in the common phrases “go to school” and “by bus”.",
  },
];

function buildSentence(words) {
  return words
    .join(" ")
    .replace(/\s+([.,!?])/g, "$1")
    .replace(/([.,!?])([A-Za-z])/g, "$1 $2");
}

export default function Writing5Page({ onBack }) {
  const [orderingIndex, setOrderingIndex] = useState(0);
  const [chosenWords, setChosenWords] = useState([]);
  const [orderingChecked, setOrderingChecked] = useState(false);
  const [orderingScore, setOrderingScore] = useState(0);
  const [orderingFinished, setOrderingFinished] = useState(false);

  const [correctionIndex, setCorrectionIndex] = useState(0);
  const [selectedCorrection, setSelectedCorrection] = useState("");
  const [correctionChecked, setCorrectionChecked] = useState(false);
  const [correctionScore, setCorrectionScore] = useState(0);
  const [correctionFinished, setCorrectionFinished] = useState(false);

  const orderingTask = orderingTasks[orderingIndex];
  const correctionTask = correctionTasks[correctionIndex];

  const currentSentence = buildSentence(
    chosenWords.map((item) => item.word)
  );

  const chooseWord = (word, originalIndex) => {
    if (orderingChecked) return;

    setChosenWords((previousWords) => [
      ...previousWords,
      {
        word,
        index: originalIndex,
      },
    ]);
  };

  const removeLastWord = () => {
    if (orderingChecked) return;

    setChosenWords((previousWords) =>
      previousWords.slice(0, -1)
    );
  };

  const resetCurrentSentence = () => {
    if (orderingChecked) return;

    setChosenWords([]);
  };

  const checkOrdering = () => {
    if (
      orderingChecked ||
      chosenWords.length !== orderingTask.words.length
    ) {
      return;
    }

    if (currentSentence === orderingTask.answer) {
      setOrderingScore((previousScore) => previousScore + 1);
    }

    setOrderingChecked(true);
  };

  const nextOrderingTask = () => {
    if (orderingIndex === orderingTasks.length - 1) {
      setOrderingFinished(true);
      return;
    }

    setOrderingIndex((previousIndex) => previousIndex + 1);
    setChosenWords([]);
    setOrderingChecked(false);
  };

  const restartOrdering = () => {
    setOrderingIndex(0);
    setChosenWords([]);
    setOrderingChecked(false);
    setOrderingScore(0);
    setOrderingFinished(false);
  };

  const checkCorrection = () => {
    if (!selectedCorrection || correctionChecked) return;

    if (selectedCorrection === correctionTask.answer) {
      setCorrectionScore((previousScore) => previousScore + 1);
    }

    setCorrectionChecked(true);
  };

  const nextCorrectionTask = () => {
    if (correctionIndex === correctionTasks.length - 1) {
      setCorrectionFinished(true);
      return;
    }

    setCorrectionIndex((previousIndex) => previousIndex + 1);
    setSelectedCorrection("");
    setCorrectionChecked(false);
  };

  const restartCorrection = () => {
    setCorrectionIndex(0);
    setSelectedCorrection("");
    setCorrectionChecked(false);
    setCorrectionScore(0);
    setCorrectionFinished(false);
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

        <header className="relative mt-6 overflow-hidden rounded-[2.5rem] border-2 border-[#644938] bg-gradient-to-br from-[#B57E5A] via-[#B17651] to-[#644938] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-11">
          <div className="absolute -right-12 -top-16 text-[11rem] opacity-20">
            ✍️
          </div>

          <div className="absolute bottom-6 right-10 hidden text-7xl md:block">
            🪭
          </div>

          <div className="relative max-w-4xl">
            <span className="inline-block rounded-full border-2 border-white bg-[#B57E5A] px-5 py-2 text-sm font-black tracking-[0.18em] text-[#644938]">
              UNIT 5 WRITING
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Build and Correct
              <span className="block text-[#D8BFAF]">
                Simple Sentences
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-[#F7F4F2]">
              Arrange words into complete sentences and correct common article
              mistakes.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 font-black text-[#644938]">
                6 ordering tasks
              </span>

              <span className="rounded-full bg-[#3E8B74] px-4 py-2 font-black">
                6 correction tasks
              </span>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-[2.5rem] border-2 border-[#644938] bg-[#B57E5A] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.18em]">
                ACTIVITY 1
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Arrange the Words
              </h2>
            </div>

            <div className="rounded-full border-2 border-[#644938] bg-white px-5 py-2 font-black">
              Score: {orderingScore}/{orderingTasks.length}
            </div>
          </div>

          {!orderingFinished ? (
            <>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="font-bold text-[#5D6965]">
                  Click the words in the correct order.
                </p>

                <span className="rounded-full border-2 border-[#644938] bg-[#F9F7F6] px-4 py-2 text-sm font-black">
                  Sentence {orderingIndex + 1}/{orderingTasks.length}
                </span>
              </div>

              <div className="mt-6 min-h-28 rounded-[2rem] border-2 border-[#644938] bg-white p-6">
                <p className="text-sm font-black tracking-[0.15em] text-[#B17651]">
                  YOUR SENTENCE
                </p>

                <p className="mt-3 text-xl font-black leading-8">
                  {currentSentence ||
                    "Your sentence will appear here ..."}
                </p>
              </div>

              <div className="mt-5 rounded-2xl border-2 border-[#644938] bg-[#F9F7F6] p-4">
                <p className="font-black text-[#644938]">
                  💡 Hint: {orderingTask.hint}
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
                      className="rounded-2xl border-2 border-[#644938] bg-white px-4 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default disabled:opacity-25"
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {orderingChecked && (
                <div
                  className={`mt-6 rounded-2xl border-2 border-[#644938] p-5 ${
                    currentSentence === orderingTask.answer
                      ? "bg-[#BEDBD2]"
                      : "bg-[#D2B6A5]"
                  }`}
                >
                  <p className="font-black">
                    {currentSentence === orderingTask.answer
                      ? "Correct! Excellent sentence. 🎉"
                      : "The word order is not correct."}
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
                  disabled={
                    chosenWords.length === 0 || orderingChecked
                  }
                  className="rounded-full border-2 border-[#644938] bg-white px-5 py-3 font-black disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Undo
                </button>

                <button
                  type="button"
                  onClick={resetCurrentSentence}
                  disabled={orderingChecked}
                  className="rounded-full border-2 border-[#644938] bg-white px-5 py-3 font-black disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Reset
                </button>

                {!orderingChecked ? (
                  <button
                    type="button"
                    onClick={checkOrdering}
                    disabled={
                      chosenWords.length !==
                      orderingTask.words.length
                    }
                    className="rounded-full border-2 border-[#644938] bg-[#51B194] px-7 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Sentence
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextOrderingTask}
                    className="rounded-full border-2 border-[#644938] bg-[#3E8B74] px-7 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                  >
                    {orderingIndex === orderingTasks.length - 1
                      ? "See Result"
                      : "Next Sentence →"}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="mt-7 rounded-[2rem] border-2 border-[#644938] bg-white p-8 text-center">
              <div className="text-7xl">
                {orderingScore >= 5 ? "🏆" : "🌟"}
              </div>

              <h3 className="mt-5 text-3xl font-black">
                Word Order Complete!
              </h3>

              <p className="mt-3 text-xl font-bold text-[#5D6965]">
                You completed {orderingScore} out of{" "}
                {orderingTasks.length} sentences correctly.
              </p>

              <button
                type="button"
                onClick={restartOrdering}
                className="mt-7 rounded-full border-2 border-[#644938] bg-[#B57E5A] px-7 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
              >
                Try Again
              </button>
            </div>
          )}
        </section>

        <section className="mt-12 rounded-[2.5rem] border-2 border-[#644938] bg-[#3E8B74] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.18em]">
                ACTIVITY 2
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Correct the Mistake
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#2D4F45]">
              Score: {correctionScore}/{correctionTasks.length}
            </div>
          </div>

          {!correctionFinished ? (
            <div className="mt-7 rounded-[2rem] border-2 border-white bg-[#1E362F] p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#B17651] px-4 py-2 text-sm font-black">
                  SENTENCE {correctionIndex + 1}
                </span>

                <span className="font-black text-[#D8BFAF]">
                  {correctionIndex + 1}/{correctionTasks.length}
                </span>
              </div>

              <div className="mt-6 rounded-2xl border-2 border-white bg-white p-5 text-[#3B2B21]">
                <p className="text-sm font-black tracking-[0.15em] text-[#B17651]">
                  INCORRECT SENTENCE
                </p>

                <p className="mt-3 text-xl font-black leading-8">
                  {correctionTask.sentence}
                </p>
              </div>

              <p className="mt-6 font-black">
                Choose the correct sentence.
              </p>

              <div className="mt-5 grid gap-4">
                {correctionTask.options.map((option) => {
                  const isSelected =
                    selectedCorrection === option;

                  const isCorrect =
                    correctionChecked &&
                    option === correctionTask.answer;

                  const isWrong =
                    correctionChecked &&
                    isSelected &&
                    option !== correctionTask.answer;

                  let optionStyle =
                    "bg-white text-[#3B2B21]";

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
                      disabled={correctionChecked}
                      onClick={() =>
                        setSelectedCorrection(option)
                      }
                      className={`rounded-2xl border-2 border-white p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {correctionChecked && (
                <div
                  className={`mt-6 rounded-2xl border-2 border-white p-5 text-[#3B2B21] ${
                    selectedCorrection === correctionTask.answer
                      ? "bg-[#BEDBD2]"
                      : "bg-[#D2B6A5]"
                  }`}
                >
                  <p className="font-black">
                    {selectedCorrection === correctionTask.answer
                      ? "Correct! The mistake has been fixed. 🎉"
                      : `Correct sentence: ${correctionTask.answer}`}
                  </p>

                  <p className="mt-2 font-semibold">
                    {correctionTask.explanation}
                  </p>
                </div>
              )}

              <div className="mt-7 flex justify-end">
                {!correctionChecked ? (
                  <button
                    type="button"
                    disabled={!selectedCorrection}
                    onClick={checkCorrection}
                    className="rounded-full border-2 border-white bg-[#51B194] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Correction
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextCorrectionTask}
                    className="rounded-full border-2 border-white bg-[#B57E5A] px-7 py-3 font-black text-[#3B2B21] shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                  >
                    {correctionIndex ===
                    correctionTasks.length - 1
                      ? "See Result"
                      : "Next Sentence →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 rounded-[2rem] border-2 border-white bg-white p-8 text-center text-[#3B2B21]">
              <div className="text-7xl">
                {correctionScore >= 5 ? "🏆" : "🌟"}
              </div>

              <h3 className="mt-5 text-3xl font-black">
                Error Correction Complete!
              </h3>

              <p className="mt-3 text-xl font-bold text-[#5D6965]">
                You corrected {correctionScore} out of{" "}
                {correctionTasks.length} sentences.
              </p>

              <button
                type="button"
                onClick={restartCorrection}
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