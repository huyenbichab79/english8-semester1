import { useState } from "react";

import Grade8AudioPanel from "./Grade8AudioPanel";

const readingAudioItems = [
  {
    label:
      "A Special House in the Central Highlands",
    text:
      "In many villages in the Central Highlands, the Rong House is the largest and most important building. It is usually built in the middle of the village and stands on high wooden posts. Its tall roof makes it easy to recognize from a distance. The Rong House is not a private home. It is a communal house where villagers meet, welcome guests, discuss important matters, and hold traditional ceremonies. During festivals, people may play gongs, perform folk dances, and share local specialties together. Each ethnic group has its own architectural style and decorations. Some houses have colourful patterns, images of animals, or religious symbols. These features represent the history, beliefs, and spiritual life of the community. A large and carefully decorated Rong House may also show that the village is prosperous.",
  },
];

const trueFalseStatements = [
  {
    statement:
      "The Rong House is usually located in the middle of the village.",
    answer: "True",
  },
  {
    statement:
      "The Rong House is mainly used as a private home for one family.",
    answer: "False",
  },
  {
    statement:
      "People may hold meetings and ceremonies in the Rong House.",
    answer: "True",
  },
  {
    statement:
      "Every Rong House has exactly the same design and decoration.",
    answer: "False",
  },
  {
    statement:
      "A large Rong House can show that the village is prosperous.",
    answer: "True",
  },
];

const matchingItems = [
  {
    definition: "a house used for village meetings and ceremonies",
    answer: "communal house",
  },
  {
    definition: "the design and style of a building",
    answer: "architecture",
  },
  {
    definition: "a tall support used to hold up a house",
    answer: "post",
  },
  {
    definition: "to show an idea or meaning",
    answer: "represent",
  },
  {
    definition: "connected with beliefs and worship",
    answer: "religious",
  },
];

const matchingOptions = [
  "architecture",
  "communal house",
  "post",
  "religious",
  "represent",
];

export default function Reading4Page({ onBack }) {
  const [trueFalseAnswers, setTrueFalseAnswers] = useState({});
  const [trueFalseChecked, setTrueFalseChecked] = useState(false);

  const [matchingAnswers, setMatchingAnswers] = useState({});
  const [matchingChecked, setMatchingChecked] = useState(false);

  const trueFalseScore = trueFalseStatements.reduce(
    (total, item, index) =>
      total + (trueFalseAnswers[index] === item.answer ? 1 : 0),
    0
  );

  const matchingScore = matchingItems.reduce(
    (total, item, index) =>
      total + (matchingAnswers[index] === item.answer ? 1 : 0),
    0
  );

  const chooseTrueFalse = (index, answer) => {
    if (trueFalseChecked) return;

    setTrueFalseAnswers((previousAnswers) => ({
      ...previousAnswers,
      [index]: answer,
    }));
  };

  const chooseMatchingAnswer = (index, answer) => {
    if (matchingChecked) return;

    setMatchingAnswers((previousAnswers) => ({
      ...previousAnswers,
      [index]: answer,
    }));
  };

  const resetReading = () => {
    setTrueFalseAnswers({});
    setTrueFalseChecked(false);
    setMatchingAnswers({});
    setMatchingChecked(false);
  };

  return (
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#1D332C]">
      <Grade8AudioPanel
        title="Reading Audio · Unit 4"
        subtitle="Choose the passage, select an English voice, and listen at a clear speed."
        items={
          readingAudioItems
        }
      />
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border-2 border-[#1D332C] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 4
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2rem] border-2 border-[#1D332C] bg-[#3E8973] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="absolute -right-12 -top-12 h-44 w-44 rotate-45 border-2 border-[#1D332C] bg-[#C7A38C]" />

          <div className="absolute bottom-5 right-12 text-7xl">
            🏠
          </div>

          <div className="relative max-w-3xl">
            <span className="inline-block border-2 border-white bg-[#8CC6B5] px-4 py-2 text-sm font-black tracking-[0.2em] shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
              READING JOURNEY
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              The Rong House
            </h1>

            <p className="mt-4 text-lg font-bold text-[#F6F9F8]">
              Read one cultural passage and complete two short activities.
            </p>
          </div>
        </header>

        <section className="mt-10 rounded-[2rem] border-2 border-[#1D332C] bg-[#C7A48E] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                CULTURAL READING
              </p>

              <h2 className="mt-2 text-3xl font-black">
                A Special House in the Central Highlands
              </h2>
            </div>

            <span className="rounded-full border-2 border-[#1D332C] bg-white px-5 py-2 font-black">
              ONE PASSAGE
            </span>
          </div>

          <article className="mt-7 space-y-5 rounded-[1.5rem] border-2 border-[#1D332C] bg-white p-6 text-lg font-semibold leading-8 text-[#5D6965] md:p-8">
            <p>
              In many villages in the Central Highlands, the Rong House is
              the largest and most important building. It is usually built in
              the middle of the village and stands on high wooden posts. Its
              tall roof makes it easy to recognize from a distance.
            </p>

            <p>
              The Rong House is not a private home. It is a communal house
              where villagers meet, welcome guests, discuss important matters,
              and hold traditional ceremonies. During festivals, people may
              play gongs, perform folk dances, and share local specialties
              together.
            </p>

            <p>
              Each ethnic group has its own architectural style and
              decorations. Some houses have colourful patterns, images of
              animals, or religious symbols. These features represent the
              history, beliefs, and spiritual life of the community. A large
              and carefully decorated Rong House may also show that the village
              is prosperous.
            </p>
          </article>

          <div className="mt-6 rounded-xl border-2 border-[#1D332C] bg-[#C7A38C] p-4 font-black">
            💡 Reading tip: Look for key words in each statement and compare
            them with the passage.
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1D332C] bg-[#2C4D43] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                ACTIVITY 1
              </p>

              <h2 className="mt-2 text-3xl font-black">
                True or False
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#1D332C]">
              Score: {trueFalseChecked ? trueFalseScore : 0}/5
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {trueFalseStatements.map((item, index) => {
              const selectedAnswer = trueFalseAnswers[index];
              const isCorrect =
                trueFalseChecked && selectedAnswer === item.answer;
              const isWrong =
                trueFalseChecked &&
                selectedAnswer &&
                selectedAnswer !== item.answer;

              return (
                <article
                  key={item.statement}
                  className="rounded-[1.5rem] border-2 border-white bg-white p-5 text-[#1D332C]"
                >
                  <p className="text-lg font-black">
                    {index + 1}. {item.statement}
                  </p>

                  <div className="mt-4 flex gap-3">
                    {["True", "False"].map((option) => {
                      const isSelected = selectedAnswer === option;
                      const isAnswer =
                        trueFalseChecked && option === item.answer;

                      let buttonStyle = "bg-white";

                      if (isSelected) {
                        buttonStyle = "bg-[#C7A38C]";
                      }

                      if (isAnswer) {
                        buttonStyle = "bg-[#BEDBD2]";
                      }

                      if (
                        trueFalseChecked &&
                        isSelected &&
                        option !== item.answer
                      ) {
                        buttonStyle = "bg-[#D2B6A5]";
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={trueFalseChecked}
                          onClick={() =>
                            chooseTrueFalse(index, option)
                          }
                          className={`rounded-xl border-2 border-[#1D332C] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-default ${buttonStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {trueFalseChecked && (
                    <p
                      className={`mt-4 rounded-xl border-2 border-[#1D332C] p-3 font-black ${
                        isCorrect
                          ? "bg-[#D9E9E4]"
                          : isWrong
                            ? "bg-[#E0D2C9]"
                            : "bg-[#F7F4F2]"
                      }`}
                    >
                      Correct answer: {item.answer}
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              disabled={
                Object.keys(trueFalseAnswers).length !==
                trueFalseStatements.length
              }
              onClick={() => setTrueFalseChecked(true)}
              className="rounded-full border-2 border-white bg-[#BE957A] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Activity 1
            </button>
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1D332C] bg-[#8CC6B5] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.2em]">
                ACTIVITY 2
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Match the Words
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#1D332C]">
              Score: {matchingChecked ? matchingScore : 0}/5
            </div>
          </div>

          <p className="mt-4 font-bold text-[#EEF3F2]">
            Choose the word that matches each meaning.
          </p>

          <div className="mt-7 space-y-5">
            {matchingItems.map((item, index) => {
              const selectedAnswer = matchingAnswers[index];
              const isCorrect =
                matchingChecked && selectedAnswer === item.answer;

              return (
                <article
                  key={item.definition}
                  className="rounded-[1.5rem] border-2 border-white bg-white p-5 text-[#1D332C]"
                >
                  <p className="text-lg font-black">
                    {index + 1}. {item.definition}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {matchingOptions.map((option) => {
                      const isSelected = selectedAnswer === option;
                      const isAnswer =
                        matchingChecked && option === item.answer;

                      let buttonStyle = "bg-[#F9F7F6]";

                      if (isSelected) {
                        buttonStyle = "bg-[#C7A38C]";
                      }

                      if (isAnswer) {
                        buttonStyle = "bg-[#BEDBD2]";
                      }

                      if (
                        matchingChecked &&
                        isSelected &&
                        option !== item.answer
                      ) {
                        buttonStyle = "bg-[#D2B6A5]";
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={matchingChecked}
                          onClick={() =>
                            chooseMatchingAnswer(index, option)
                          }
                          className={`rounded-xl border-2 border-[#1D332C] px-4 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-default ${buttonStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {matchingChecked && (
                    <p
                      className={`mt-4 rounded-xl border-2 border-[#1D332C] p-3 font-black ${
                        isCorrect ? "bg-[#D9E9E4]" : "bg-[#E0D2C9]"
                      }`}
                    >
                      Correct answer: {item.answer}
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={resetReading}
              className="rounded-full border-2 border-white bg-white px-6 py-3 font-black text-[#1D332C]"
            >
              Reset Activities
            </button>

            <button
              type="button"
              disabled={
                Object.keys(matchingAnswers).length !==
                matchingItems.length
              }
              onClick={() => setMatchingChecked(true)}
              className="rounded-full border-2 border-white bg-[#BE957A] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Activity 2
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}