import { useState } from "react";

const orderingTasks = [
  {
    words: [
      "Viet",
      "Nam",
      "has",
      "54",
      "ethnic",
      "groups",
      ".",
    ],
    answer: "Viet Nam has 54 ethnic groups.",
  },
  {
    words: [
      "many",
      "live",
      "in",
      "stilt",
      "houses",
      "families",
      ".",
    ],
    answer: "Many families live in stilt houses.",
  },
  {
    words: [
      "Where",
      "the",
      "Tay",
      "people",
      "do",
      "live",
      "?",
    ],
    answer: "Where do the Tay people live?",
  },
  {
    words: [
      "farmers",
      "raise",
      "livestock",
      "and",
      "poultry",
      ".",
    ],
    answer: "Farmers raise livestock and poultry.",
  },
  {
    words: [
      "is",
      "Sa",
      "Pa",
      "famous",
      "for",
      "terraced",
      "fields",
      ".",
    ],
    answer: "Sa Pa is famous for terraced fields.",
  },
  {
    words: [
      "should",
      "traditional",
      "customs",
      "we",
      "preserve",
      ".",
    ],
    answer: "We should preserve traditional customs.",
  },
];

const correctionTasks = [
  {
    sentence: "Viet Nam has 54 ethnic group.",
    options: [
      "Viet Nam has 54 ethnic groups.",
      "Viet Nam have 54 ethnic groups.",
      "Viet Nam has 54 ethnics group.",
      "Viet Nam has 54 group ethnic.",
    ],
    answer: "Viet Nam has 54 ethnic groups.",
    explanation:
      "Use the plural noun “groups” after the number 54.",
  },
  {
    sentence: "There are much information about ethnic minorities.",
    options: [
      "There is many information about ethnic minorities.",
      "There are a few information about ethnic minorities.",
      "There is a lot of information about ethnic minorities.",
      "There are much informations about ethnic minorities.",
    ],
    answer:
      "There is a lot of information about ethnic minorities.",
    explanation:
      "Information is uncountable, so use “is” and “a lot of”.",
  },
  {
    sentence: "Does the Thai people live in stilt houses?",
    options: [
      "Do the Thai people live in stilt houses?",
      "Does the Thai people lives in stilt houses?",
      "Are the Thai people live in stilt houses?",
      "Did the Thai people lives in stilt houses?",
    ],
    answer: "Do the Thai people live in stilt houses?",
    explanation:
      "Use “Do” with the plural subject “the Thai people”.",
  },
  {
    sentence: "The house stands on high wooden post.",
    options: [
      "The house stand on high wooden posts.",
      "The house stands on high wooden posts.",
      "The house stands on high woodens post.",
      "The house standing on high wooden posts.",
    ],
    answer: "The house stands on high wooden posts.",
    explanation:
      "Use “stands” with the singular subject and “posts” in the plural.",
  },
  {
    sentence: "Many women weave colourful cloths by hand.",
    options: [
      "Many woman weave colourful cloth by hand.",
      "Many women weaves colourful cloth by hand.",
      "Many women weave colourful cloth by hand.",
      "Many womens weave colourful cloth by hand.",
    ],
    answer: "Many women weave colourful cloth by hand.",
    explanation:
      "Women is already plural, and cloth is uncountable in this meaning.",
  },
  {
    sentence: "How many rice do they need?",
    options: [
      "How much rice do they need?",
      "How many rices do they need?",
      "How much rices do they need?",
      "How a lot of rice do they need?",
    ],
    answer: "How much rice do they need?",
    explanation:
      "Rice is uncountable, so use “How much”.",
  },
];

function buildSentence(words) {
  return words.join(" ").replace(/\s+([.,!?])/g, "$1");
}

export default function Writing4Page({ onBack }) {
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

  const resetOrdering = () => {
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
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#1D332C]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border-2 border-[#1D332C] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 4
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2rem] border-2 border-[#1D332C] bg-[#BE957A] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="absolute -right-12 -top-12 h-44 w-44 rotate-45 border-2 border-[#1D332C] bg-[#C7A38C]" />

          <div className="absolute bottom-5 right-12 text-7xl">
            ✍️
          </div>

          <div className="relative max-w-3xl">
            <span className="inline-block border-2 border-white bg-[#8CC6B5] px-4 py-2 text-sm font-black tracking-[0.2em] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              SENTENCE WORKSHOP
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Arrange. Correct. Improve.
            </h1>

            <p className="mt-4 text-lg font-bold text-[#F7F4F2]">
              Build complete sentences and correct common grammar mistakes.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border-2 border-white bg-white px-4 py-2 font-black text-[#1D332C]">
                6 ordering tasks
              </span>

              <span className="rounded-full border-2 border-white bg-[#3E8973] px-4 py-2 font-black">
                6 correction tasks
              </span>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-[#C7A38C] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                ACTIVITY 1
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Arrange the Words
              </h2>
            </div>

            <div className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-2 font-black">
              Score: {orderingScore}/{orderingTasks.length}
            </div>
          </div>

          {!orderingFinished ? (
            <>
              <p className="mt-5 font-bold text-[#5D6965]">
                Click the words in the correct order to make a complete
                sentence.
              </p>

              <div className="mt-6 min-h-24 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-5">
                <p className="text-xl font-black">
                  {currentSentence ||
                    "Your sentence will appear here ..."}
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
                      className="rounded-xl border-2 border-[#1D332C] bg-white px-4 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default disabled:opacity-25"
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {orderingChecked && (
                <div
                  className={`mt-6 rounded-xl border-2 border-[#1D332C] p-5 ${
                    currentSentence === orderingTask.answer
                      ? "bg-[#BEDBD2]"
                      : "bg-[#D2B6A5]"
                  }`}
                >
                  <p className="font-black">
                    {currentSentence === orderingTask.answer
                      ? "Correct! Excellent sentence. 🎉"
                      : "The word order is not correct yet."}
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
                  className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-3 font-black disabled:opacity-40"
                >
                  Undo
                </button>

                <button
                  type="button"
                  onClick={resetOrdering}
                  className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-3 font-black"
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
                    className="rounded-full border-2 border-[#1D332C] bg-[#8CC6B5] px-7 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Sentence
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextOrderingTask}
                    className="rounded-full border-2 border-[#1D332C] bg-[#3E8973] px-7 py-3 font-black text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
                  >
                    {orderingIndex === orderingTasks.length - 1
                      ? "See Result"
                      : "Next Sentence →"}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="mt-7 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-8 text-center">
              <div className="text-7xl">
                {orderingScore === 6 ? "🏆" : "🌟"}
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
                className="mt-7 rounded-full border-2 border-[#1D332C] bg-[#C7A48E] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
              >
                Try Again
              </button>
            </div>
          )}
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1D332C] bg-[#3E8973] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                ACTIVITY 2
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Correct the Mistake
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#1D332C]">
              Score: {correctionScore}/{correctionTasks.length}
            </div>
          </div>

          {!correctionFinished ? (
            <div className="mt-7 rounded-[1.5rem] border-2 border-white bg-[#2C4D43] p-6 md:p-8">
              <span className="rounded-full bg-[#BE957A] px-4 py-2 text-sm font-black">
                SENTENCE {correctionIndex + 1}
              </span>

              <div className="mt-6 rounded-xl border-2 border-white bg-white p-5 text-[#1D332C]">
                <p className="text-sm font-black tracking-[0.2em] text-[#BE957A]">
                  INCORRECT SENTENCE
                </p>

                <p className="mt-3 text-xl font-black">
                  {correctionTask.sentence}
                </p>
              </div>

              <p className="mt-6 font-black">
                Choose the correctly written sentence.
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
                    "bg-white text-[#1D332C]";

                  if (isSelected) {
                    optionStyle =
                      "bg-[#C7A38C] text-[#1D332C]";
                  }

                  if (isCorrect) {
                    optionStyle = "bg-[#BEDBD2] text-[#1D332C]";
                  }

                  if (isWrong) {
                    optionStyle = "bg-[#D2B6A5] text-[#1D332C]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={correctionChecked}
                      onClick={() =>
                        setSelectedCorrection(option)
                      }
                      className={`rounded-xl border-2 border-white p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {correctionChecked && (
                <div
                  className={`mt-6 rounded-xl border-2 border-white p-5 text-[#1D332C] ${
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
                    className="rounded-full border-2 border-white bg-[#8CC6B5] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Correction
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextCorrectionTask}
                    className="rounded-full border-2 border-white bg-[#C7A38C] px-7 py-3 font-black text-[#1D332C] shadow-[0_12px_28px_rgba(62,93,90,0.10)]"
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
            <div className="mt-7 rounded-[1.5rem] border-2 border-white bg-white p-8 text-center text-[#1D332C]">
              <div className="text-7xl">
                {correctionScore === 6 ? "🏆" : "🌟"}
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