import { useState } from "react";

import Grade8AudioPanel from "./Grade8AudioPanel";

const readingAudioItems = [
  {
    label: "Giving Gifts Politely",
    text:
      "Gift-giving is an important custom in Viet Nam. People often give small gifts on birthdays, at Tet, or on other special occasions. These gifts can show love, respect, thanks, or good wishes. The way people give a gift depends on the situation. A personal gift for one friend or partner can be given privately. A gift for a whole office should be given when all the employees are together. People should choose the gift and its wrapping carefully. Black wrapping paper is usually avoided because it is connected with funerals and bad luck. Sharp objects such as knives and scissors are also unsuitable because they may suggest cutting a relationship. Vietnamese people do not always open a gift immediately. Some people open it later. The giver should respect this choice. When receiving a gift, it is always polite to smile and say thank you.",
  },
];

const trueFalseStatements = [
  {
    statement:
      "Small gifts can show love, respect, or thanks in Viet Nam.",
    answer: "True",
  },
  {
    statement:
      "Vietnamese people only give gifts during business meetings.",
    answer: "False",
  },
  {
    statement:
      "A gift for one person can be given at a private meeting.",
    answer: "True",
  },
  {
    statement:
      "Black wrapping paper is a common choice for a lucky gift.",
    answer: "False",
  },
  {
    statement:
      "The receiver may open the gift later instead of opening it immediately.",
    answer: "True",
  },
];

const matchingItems = [
  {
    beginning: "A small gift can express",
    answer: "respect and gratitude.",
  },
  {
    beginning: "A gift for the whole office should be given",
    answer: "when all the employees are present.",
  },
  {
    beginning: "People should avoid black wrapping paper because",
    answer: "it is connected with bad luck and funerals.",
  },
  {
    beginning: "Knives and scissors are not suitable gifts because",
    answer: "they may suggest cutting a relationship.",
  },
  {
    beginning: "After receiving a gift, a person should",
    answer: "say thank you politely.",
  },
];

const matchingOptions = [
  "respect and gratitude.",
  "when all the employees are present.",
  "it is connected with bad luck and funerals.",
  "they may suggest cutting a relationship.",
  "say thank you politely.",
];

export default function Reading5Page({ onBack }) {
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

  const resetActivities = () => {
    setTrueFalseAnswers({});
    setTrueFalseChecked(false);
    setMatchingAnswers({});
    setMatchingChecked(false);
  };

  return (
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#3B2B21]">
      <Grade8AudioPanel
        title="Reading Audio · Unit 5"
        subtitle="Choose the passage, select an English voice, and listen at a clear speed."
        items={
          readingAudioItems
        }
      />
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border-2 border-[#644938] bg-white px-5 py-2 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1"
        >
          ← Unit 5
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2.5rem] border-2 border-[#644938] bg-gradient-to-br from-[#936242] via-[#B17651] to-[#644938] p-7 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-11">
          <div className="absolute -right-12 -top-16 text-[11rem] opacity-20">
            🎁
          </div>

          <div className="absolute bottom-6 right-10 hidden text-7xl md:block">
            🧧
          </div>

          <div className="relative max-w-4xl">
            <span className="inline-block rounded-full border-2 border-white bg-[#B57E5A] px-5 py-2 text-sm font-black tracking-[0.18em] text-[#644938]">
              UNIT 5 READING
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Gift-Giving Customs
              <span className="block text-[#D8BFAF]">
                in Viet Nam
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-[#F7F4F2]">
              Read one short passage and complete two simple activities.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 font-black text-[#644938]">
                1 passage
              </span>

              <span className="rounded-full bg-[#3E8B74] px-4 py-2 font-black">
                True or False
              </span>

              <span className="rounded-full bg-[#8DC7B6] px-4 py-2 font-black">
                Matching
              </span>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-[2.5rem] border-2 border-[#644938] bg-[#B57E5A] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.18em]">
                READING PASSAGE
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Giving Gifts Politely
              </h2>
            </div>

            <span className="rounded-full border-2 border-[#644938] bg-white px-5 py-2 font-black">
              EASY READING
            </span>
          </div>

          <article className="mt-7 space-y-5 rounded-[2rem] border-2 border-[#644938] bg-white p-6 text-lg font-semibold leading-8 text-[#5D6965] md:p-8">
            <p>
              Gift-giving is an important custom in Viet Nam. People often give
              small gifts on birthdays, at Tet, or on other special occasions.
              These gifts can show love, respect, thanks, or good wishes.
            </p>

            <p>
              The way people give a gift depends on the situation. A personal
              gift for one friend or partner can be given privately. A gift for
              a whole office should be given when all the employees are
              together.
            </p>

            <p>
              People should choose the gift and its wrapping carefully. Black
              wrapping paper is usually avoided because it is connected with
              funerals and bad luck. Sharp objects such as knives and scissors
              are also unsuitable because they may suggest cutting a
              relationship.
            </p>

            <p>
              Vietnamese people do not always open a gift immediately. Some
              people open it later. The giver should respect this choice. When
              receiving a gift, it is always polite to smile and say thank you.
            </p>
          </article>

          <div className="mt-6 rounded-2xl border-2 border-[#644938] bg-[#D8BFAF] p-5">
            <p className="font-black text-[#644938]">
              📌 Reading Tip
            </p>

            <p className="mt-2 font-bold">
              Look for important words such as gift, private, black, knives,
              open, and thank you.
            </p>
          </div>
        </section>

        <section className="mt-12 rounded-[2.5rem] border-2 border-[#644938] bg-[#51B194] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.18em]">
                ACTIVITY 1
              </p>

              <h2 className="mt-2 text-3xl font-black">
                True or False
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#51B194]">
              Score: {trueFalseChecked ? trueFalseScore : 0}/5
            </div>
          </div>

          <p className="mt-4 font-bold text-[#EEF3F2]">
            Read each statement and choose True or False.
          </p>

          <div className="mt-7 space-y-5">
            {trueFalseStatements.map((item, index) => {
              const selectedAnswer = trueFalseAnswers[index];

              const isCorrect =
                trueFalseChecked &&
                selectedAnswer === item.answer;

              const isWrong =
                trueFalseChecked &&
                selectedAnswer &&
                selectedAnswer !== item.answer;

              return (
                <article
                  key={item.statement}
                  className="rounded-[2rem] border-2 border-white bg-white p-5 text-[#3B2B21]"
                >
                  <p className="text-lg font-black leading-7">
                    {index + 1}. {item.statement}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {["True", "False"].map((option) => {
                      const isSelected = selectedAnswer === option;

                      const isAnswer =
                        trueFalseChecked &&
                        option === item.answer;

                      let optionStyle = "bg-[#F9F7F6]";

                      if (isSelected) {
                        optionStyle = "bg-[#B57E5A]";
                      }

                      if (isAnswer) {
                        optionStyle = "bg-[#BEDBD2]";
                      }

                      if (
                        trueFalseChecked &&
                        isSelected &&
                        option !== item.answer
                      ) {
                        optionStyle = "bg-[#D2B6A5]";
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={trueFalseChecked}
                          onClick={() =>
                            chooseTrueFalse(index, option)
                          }
                          className={`rounded-full border-2 border-[#644938] px-6 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {trueFalseChecked && (
                    <div
                      className={`mt-5 rounded-2xl border-2 border-[#644938] p-4 ${
                        isCorrect
                          ? "bg-[#D9E9E4]"
                          : isWrong
                            ? "bg-[#E0D2C9]"
                            : "bg-[#F7F4F2]"
                      }`}
                    >
                      <p className="font-black">
                        Correct answer: {item.answer}
                      </p>
                    </div>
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
              className="rounded-full border-2 border-white bg-[#B17651] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Activity 1
            </button>
          </div>
        </section>

        <section className="mt-12 rounded-[2.5rem] border-2 border-[#644938] bg-[#3E8B74] p-6 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-black tracking-[0.18em]">
                ACTIVITY 2
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Match the Sentence Parts
              </h2>
            </div>

            <div className="rounded-full border-2 border-white bg-white px-5 py-2 font-black text-[#2D4F45]">
              Score: {matchingChecked ? matchingScore : 0}/5
            </div>
          </div>

          <p className="mt-4 font-bold text-[#F6F9F8]">
            Choose the correct ending for each sentence.
          </p>

          <div className="mt-7 space-y-5">
            {matchingItems.map((item, index) => {
              const selectedAnswer = matchingAnswers[index];

              const isCorrect =
                matchingChecked &&
                selectedAnswer === item.answer;

              return (
                <article
                  key={item.beginning}
                  className="rounded-[2rem] border-2 border-white bg-white p-5 text-[#3B2B21]"
                >
                  <p className="text-lg font-black leading-7">
                    {index + 1}. {item.beginning} ...
                  </p>

                  <div className="mt-5 grid gap-3">
                    {matchingOptions.map((option) => {
                      const isSelected =
                        selectedAnswer === option;

                      const isAnswer =
                        matchingChecked &&
                        option === item.answer;

                      const isWrong =
                        matchingChecked &&
                        isSelected &&
                        option !== item.answer;

                      let optionStyle = "bg-[#F9F7F6]";

                      if (isSelected) {
                        optionStyle = "bg-[#B57E5A]";
                      }

                      if (isAnswer) {
                        optionStyle = "bg-[#BEDBD2]";
                      }

                      if (isWrong) {
                        optionStyle = "bg-[#D2B6A5]";
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={matchingChecked}
                          onClick={() =>
                            chooseMatchingAnswer(index, option)
                          }
                          className={`rounded-2xl border-2 border-[#644938] p-4 text-left font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] transition hover:-translate-y-1 disabled:cursor-default ${optionStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {matchingChecked && (
                    <div
                      className={`mt-5 rounded-2xl border-2 border-[#644938] p-4 ${
                        isCorrect
                          ? "bg-[#D9E9E4]"
                          : "bg-[#E0D2C9]"
                      }`}
                    >
                      <p className="font-black">
                        Correct ending: {item.answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={resetActivities}
              className="rounded-full border-2 border-white bg-white px-6 py-3 font-black text-[#2D4F45]"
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
              className="rounded-full border-2 border-white bg-[#51B194] px-7 py-3 font-black shadow-[0_12px_28px_rgba(62,93,90,0.10)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Activity 2
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}