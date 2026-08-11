import { useState } from "react";

import Grade8AudioPanel from "./Grade8AudioPanel";

const readingAudioItems = [
  {
    label: "Tradition Meets Technology",
    text:
      "For thousands of years, many Mongolian families have followed a nomadic lifestyle. They move across the countryside to find fresh grass and water for their horses, sheep, goats and cattle. Their animals provide milk, meat and other products that support the family. A traditional Mongolian home is called a ger. It is round, warm and easy to move. Families can take it down, transport it and rebuild it in another place. During warm months, they work outdoors, care for their animals and prepare dairy products. In winter, they spend more time inside because temperatures can become extremely low. Today, modern technology is changing some parts of nomadic life. Many herders use motorbikes instead of horses to follow their animals. Trucks can carry a family's ger and equipment more quickly than traditional carts. Solar panels are also becoming common. They provide electricity for lights, televisions and mobile phones. Families can receive information, contact other people and use modern devices while continuing to live far from cities. Technology does not always replace tradition. In many cases, it helps traditional communities adapt while keeping their special way of life.",
  },
];

const trueFalseStatements = [
  {
    level: "MEDIUM",
    statement:
      "Many Mongolian families move to find fresh grass for their animals.",
    answer: "True",
    explanation:
      "They move from place to place so their livestock can find grass.",
  },
  {
    level: "MEDIUM",
    statement:
      "Mongolian nomads depend mainly on office jobs for their living.",
    answer: "False",
    explanation:
      "They depend mainly on livestock such as horses, sheep, goats and cattle.",
  },
  {
    level: "MEDIUM",
    statement:
      "A traditional Mongolian home is called a ger.",
    answer: "True",
    explanation:
      "A ger is a round traditional home that can be moved easily.",
  },
  {
    level: "MEDIUM",
    statement:
      "Nomadic families stay in the same place throughout the year.",
    answer: "False",
    explanation:
      "They may move several times during the year.",
  },
  {
    level: "MEDIUM",
    statement:
      "Solar panels can provide electricity for mobile phones and televisions.",
    answer: "True",
    explanation:
      "Solar panels help nomadic families use electronic devices.",
  },
  {
    level: "GOOD",
    statement:
      "Modern technology has completely ended the traditional nomadic lifestyle.",
    answer: "False",
    explanation:
      "Technology changes some activities, but many traditions still continue.",
  },
];

const matchingItems = [
  {
    level: "MEDIUM",
    beginning: "Nomadic families move because",
    answer: "their animals need fresh grass.",
  },
  {
    level: "MEDIUM",
    beginning: "A ger is useful because",
    answer: "it can be taken down and moved.",
  },
  {
    level: "MEDIUM",
    beginning: "In warm weather, families often",
    answer: "collect milk and prepare dairy products.",
  },
  {
    level: "GOOD",
    beginning: "Motorbikes help herders",
    answer: "follow and manage their animals more easily.",
  },
  {
    level: "GOOD",
    beginning: "Solar energy allows families",
    answer: "to use modern devices without living in a city.",
  },
  {
    level: "ADVANCED",
    beginning: "The passage mainly shows that",
    answer:
      "traditional lifestyles can adapt to modern technology.",
  },
];

const matchingOptions = [
  "their animals need fresh grass.",
  "it can be taken down and moved.",
  "collect milk and prepare dairy products.",
  "follow and manage their animals more easily.",
  "to use modern devices without living in a city.",
  "traditional lifestyles can adapt to modern technology.",
];

const wordMeaningQuestions = [
  {
    level: "MEDIUM",
    type: "SYNONYM",
    question:
      "The word “fresh” in the passage is closest in meaning to ______.",
    options: ["new", "dry", "old", "dirty"],
    answer: "new",
    explanation:
      "Fresh grass means grass that is new and suitable for animals.",
  },
  {
    level: "MEDIUM",
    type: "SYNONYM",
    question:
      "The word “support” in the passage is closest in meaning to ______.",
    options: ["help", "leave", "change", "follow"],
    answer: "help",
    explanation:
      "Support means to help a person or activity continue.",
  },
  {
    level: "MEDIUM",
    type: "SYNONYM",
    question:
      "The word “common” in the passage is closest in meaning to ______.",
    options: ["usual", "rare", "difficult", "private"],
    answer: "usual",
    explanation:
      "Common means usual or found in many places.",
  },
  {
    level: "MEDIUM",
    type: "ANTONYM",
    question:
      "The word “traditional” in the passage is opposite in meaning to ______.",
    options: ["modern", "local", "special", "simple"],
    answer: "modern",
    explanation:
      "Traditional refers to older ways, while modern refers to newer ways.",
  },
  {
    level: "GOOD",
    type: "ANTONYM",
    question:
      "The phrase “far from” in the passage is opposite in meaning to ______.",
    options: ["close to", "different from", "outside", "behind"],
    answer: "close to",
    explanation:
      "Far from means a long distance away. Close to has the opposite meaning.",
  },
];

const levelStyles = {
  MEDIUM: "bg-[#E9DFD8] text-[#5E4535]",
  GOOD: "bg-[#D9E9E4] text-[#376155]",
  ADVANCED: "bg-[#DCEBE7] text-[#396558]",
};

export default function Reading6Page({ onBack }) {
  const [trueFalseAnswers, setTrueFalseAnswers] = useState({});
  const [trueFalseChecked, setTrueFalseChecked] = useState(false);

  const [matchingAnswers, setMatchingAnswers] = useState({});
  const [matchingChecked, setMatchingChecked] = useState(false);

  const [wordMeaningAnswers, setWordMeaningAnswers] = useState({});
  const [wordMeaningChecked, setWordMeaningChecked] = useState(false);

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

  const wordMeaningScore = wordMeaningQuestions.reduce(
    (total, item, index) =>
      total +
      (wordMeaningAnswers[index] === item.answer ? 1 : 0),
    0
  );

  const totalScore =
    trueFalseScore + matchingScore + wordMeaningScore;

  const allCompleted =
    trueFalseChecked &&
    matchingChecked &&
    wordMeaningChecked;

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

  const chooseWordMeaningAnswer = (index, answer) => {
    if (wordMeaningChecked) return;

    setWordMeaningAnswers((previousAnswers) => ({
      ...previousAnswers,
      [index]: answer,
    }));
  };

  const resetActivities = () => {
    setTrueFalseAnswers({});
    setTrueFalseChecked(false);

    setMatchingAnswers({});
    setMatchingChecked(false);

    setWordMeaningAnswers({});
    setWordMeaningChecked(false);
  };

  return (
    <main className="min-h-screen bg-[#F4F1EF] px-4 py-6 text-[#28473E]">
      <Grade8AudioPanel
        title="Reading Audio · Unit 6"
        subtitle="Choose the passage, select an English voice, and listen at a clear speed."
        items={
          readingAudioItems
        }
      />
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-[#DBC5B7] bg-white px-5 py-2 font-semibold text-[#355E52] shadow-sm transition hover:bg-[#EFE7E2]"
        >
          ← Unit 6
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2.25rem] border border-[#CCD2D0] bg-gradient-to-br from-[#355F52] via-[#427566] to-[#6A7874] px-7 py-10 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:px-12 md:py-14">
          <div className="absolute right-10 top-8 h-28 w-28 rounded-full border border-white/15" />
          <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-white/5" />

          <div className="relative max-w-4xl">
            <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.2em]">
              UNIT 6 · READING
            </span>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight md:text-6xl">
              A Nomadic Lifestyle
              <span className="mt-2 block text-[#D8E9E4]">
                in a Modern World
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[#EDF3F1] md:text-lg">
              Read about Mongolian nomads and discover how traditional life
              changes with modern technology.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                1 passage
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                True or False
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                Matching
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                Synonym or Antonym
              </span>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-[2rem] border border-[#DCCBC0] bg-white p-7 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#768681]">
                READING PASSAGE
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
                Tradition Meets Technology
              </h2>
            </div>

            <span className="rounded-full bg-[#E8EFED] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#437868]">
              EASY TO FOLLOW
            </span>
          </div>

          <article className="mt-8 space-y-5 text-[17px] leading-8 text-[#3F6F61]">
            <p>
              For thousands of years, many Mongolian families have followed a
              nomadic lifestyle. They move across the countryside to find fresh
              grass and water for their horses, sheep, goats and cattle. Their
              animals provide milk, meat and other products that support the
              family.
            </p>

            <p>
              A traditional Mongolian home is called a ger. It is round, warm
              and easy to move. Families can take it down, transport it and
              rebuild it in another place. During warm months, they work
              outdoors, care for their animals and prepare dairy products. In
              winter, they spend more time inside because temperatures can
              become extremely low.
            </p>

            <p>
              Today, modern technology is changing some parts of nomadic life.
              Many herders use motorbikes instead of horses to follow their
              animals. Trucks can carry a family’s ger and equipment more
              quickly than traditional carts.
            </p>

            <p>
              Solar panels are also becoming common. They provide electricity
              for lights, televisions and mobile phones. Families can receive
              information, contact other people and use modern devices while
              continuing to live far from cities. Technology does not always
              replace tradition. In many cases, it helps traditional
              communities adapt while keeping their special way of life.
            </p>
          </article>

          <div className="mt-7 rounded-[1.5rem] bg-[#EFE7E2] p-6">
            <p className="text-sm font-semibold tracking-[0.16em] text-[#626E6A]">
              READING TIP
            </p>

            <p className="mt-3 leading-7 text-[#5A6662]">
              Focus on why families move, how they live and how technology
              supports their lifestyle.
            </p>
          </div>
        </section>

        <section className="mt-12 rounded-[2.25rem] border border-[#CBD1CF] bg-[#E5F0ED] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#66736F]">
                ACTIVITY 1
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                True or False
              </h2>
            </div>

            <div className="rounded-full bg-white px-5 py-2 font-semibold text-[#386356]">
              Score: {trueFalseChecked ? trueFalseScore : 0}/6
            </div>
          </div>

          <p className="mt-4 text-[#66726F]">
            Decide whether each statement agrees with the passage.
          </p>

          <div className="mt-7 space-y-4">
            {trueFalseStatements.map((item, index) => {
              const selectedAnswer = trueFalseAnswers[index];

              const isCorrect =
                trueFalseChecked &&
                selectedAnswer === item.answer;

              return (
                <article
                  key={item.statement}
                  className="rounded-[1.5rem] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="max-w-4xl font-medium leading-7 text-[#305449]">
                      {index + 1}. {item.statement}
                    </p>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        levelStyles[item.level]
                      }`}
                    >
                      {item.level}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {["True", "False"].map((option) => {
                      const isSelected =
                        selectedAnswer === option;

                      const isAnswer =
                        trueFalseChecked &&
                        option === item.answer;

                      const isWrong =
                        trueFalseChecked &&
                        isSelected &&
                        option !== item.answer;

                      let optionStyle =
                        "border-[#DDCDC2] bg-[#F5F2F1]";

                      if (isSelected) {
                        optionStyle =
                          "border-[#9CA7A4] bg-[#D9EAE5]";
                      }

                      if (isAnswer) {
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
                          disabled={trueFalseChecked}
                          onClick={() =>
                            chooseTrueFalse(index, option)
                          }
                          className={`rounded-full border px-6 py-2.5 font-semibold text-[#365F53] transition disabled:cursor-default ${optionStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {trueFalseChecked && (
                    <div
                      className={`mt-5 rounded-xl p-4 ${
                        isCorrect
                          ? "bg-[#DBEAE6]"
                          : "bg-[#ECE2DC]"
                      }`}
                    >
                      <p className="font-semibold">
                        Correct answer: {item.answer}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-[#5A6662]">
                        {item.explanation}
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
              className="rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Activity 1
            </button>
          </div>
        </section>

        <section className="mt-12 rounded-[2.25rem] border border-[#DCCBC0] bg-[#EFE7E2] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#66726F]">
                ACTIVITY 2
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Match the Ideas
              </h2>
            </div>

            <div className="rounded-full bg-white px-5 py-2 font-semibold text-[#515B58]">
              Score: {matchingChecked ? matchingScore : 0}/6
            </div>
          </div>

          <p className="mt-4 text-[#5D6865]">
            Choose the best ending for each sentence.
          </p>

          <div className="mt-7 space-y-4">
            {matchingItems.map((item, index) => {
              const selectedAnswer = matchingAnswers[index];

              const isCorrect =
                matchingChecked &&
                selectedAnswer === item.answer;

              return (
                <article
                  key={item.beginning}
                  className="rounded-[1.5rem] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="font-medium leading-7 text-[#305449]">
                      {index + 1}. {item.beginning}
                    </p>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        levelStyles[item.level]
                      }`}
                    >
                      {item.level}
                    </span>
                  </div>

                  <select
                    value={selectedAnswer || ""}
                    disabled={matchingChecked}
                    onChange={(event) =>
                      chooseMatchingAnswer(
                        index,
                        event.target.value
                      )
                    }
                    className="mt-5 w-full rounded-xl border border-[#DCCCC1] bg-[#F6F4F2] px-4 py-3 text-[#376255] outline-none transition focus:border-[#8A9793] disabled:cursor-default"
                  >
                    <option value="">
                      Select the best ending
                    </option>

                    {matchingOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  {matchingChecked && (
                    <div
                      className={`mt-5 rounded-xl p-4 ${
                        isCorrect
                          ? "bg-[#DBEAE6]"
                          : "bg-[#ECE2DC]"
                      }`}
                    >
                      <p className="font-semibold">
                        {isCorrect
                          ? "Correct."
                          : `Correct ending: ${item.answer}`}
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
                Object.keys(matchingAnswers).length !==
                matchingItems.length
              }
              onClick={() => setMatchingChecked(true)}
              className="rounded-full bg-[#BC8969] px-7 py-3 font-semibold text-white transition hover:bg-[#B07550] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Activity 2
            </button>
          </div>
        </section>

        <section className="mt-12 rounded-[2.25rem] border border-[#CCD2D0] bg-[#E3F0EC] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#66736F]">
                ACTIVITY 3
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Synonym or Antonym
              </h2>
            </div>

            <div className="rounded-full bg-white px-5 py-2 font-semibold text-[#386356]">
              Score: {wordMeaningChecked ? wordMeaningScore : 0}/5
            </div>
          </div>

          <p className="mt-4 text-[#66726F]">
            Choose the word or phrase with the closest or opposite meaning.
          </p>

          <div className="mt-7 space-y-4">
            {wordMeaningQuestions.map((item, index) => {
              const selectedAnswer =
                wordMeaningAnswers[index];

              const isCorrect =
                wordMeaningChecked &&
                selectedAnswer === item.answer;

              return (
                <article
                  key={item.question}
                  className="rounded-[1.5rem] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex rounded-full bg-[#EBF1EF] px-3 py-1 text-xs font-semibold tracking-[0.12em] text-[#636F6C]">
                        {item.type}
                      </span>

                      <p className="mt-4 font-medium leading-7 text-[#305449]">
                        {index + 1}. {item.question}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        levelStyles[item.level]
                      }`}
                    >
                      {item.level}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {item.options.map((option) => {
                      const isSelected =
                        selectedAnswer === option;

                      const isAnswer =
                        wordMeaningChecked &&
                        option === item.answer;

                      const isWrong =
                        wordMeaningChecked &&
                        isSelected &&
                        option !== item.answer;

                      let optionStyle =
                        "border-[#DDCDC2] bg-[#F5F2F1]";

                      if (isSelected) {
                        optionStyle =
                          "border-[#9CA7A4] bg-[#D9EAE5]";
                      }

                      if (isAnswer) {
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
                          disabled={wordMeaningChecked}
                          onClick={() =>
                            chooseWordMeaningAnswer(
                              index,
                              option
                            )
                          }
                          className={`rounded-xl border px-4 py-3 text-left font-medium text-[#365F53] transition disabled:cursor-default ${optionStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {wordMeaningChecked && (
                    <div
                      className={`mt-5 rounded-xl p-4 ${
                        isCorrect
                          ? "bg-[#DBEAE6]"
                          : "bg-[#ECE2DC]"
                      }`}
                    >
                      <p className="font-semibold">
                        {isCorrect
                          ? "Correct."
                          : `Correct answer: ${item.answer}`}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-[#5A6662]">
                        {item.explanation}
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
                Object.keys(wordMeaningAnswers).length !==
                wordMeaningQuestions.length
              }
              onClick={() => setWordMeaningChecked(true)}
              className="rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Activity 3
            </button>
          </div>
        </section>

        {allCompleted && (
          <section className="mt-12 rounded-[2rem] border border-[#CCD2D0] bg-white p-8 text-center shadow-[0_12px_28px_rgba(62,93,90,0.10)]">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#71807B]">
              READING COMPLETE
            </p>

            <h2 className="mt-4 font-serif text-4xl font-semibold text-[#2E5348]">
              {totalScore}/17
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[#66726F]">
              {totalScore >= 14
                ? "Excellent reading comprehension."
                : totalScore >= 10
                  ? "Good work. Review the passage for a few important details."
                  : "Read the passage again and focus on the main ideas and vocabulary."}
            </p>

            <button
              type="button"
              onClick={resetActivities}
              className="mt-7 rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45]"
            >
              Try Again
            </button>
          </section>
        )}
      </div>
    </main>
  );
}