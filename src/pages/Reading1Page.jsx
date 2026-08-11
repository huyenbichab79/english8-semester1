import { useState } from "react";
import Grade8AudioPanel from "./Grade8AudioPanel";
const readingPassages = [
  {
    id: 1,
    title: "Jogging",
    level: "Reading 1",
    paragraphs: [
      "Jogging is not only a popular outdoor leisure activity but also a daily exercise that brings many health benefits.",

      "First, jogging is good for your circulatory system. Many studies have shown that people who jog regularly have healthier hearts than those who do not. This means they are less likely to suffer from heart-related diseases.",

      "Second, jogging is great for people who want to lose weight. When you jog, your body burns a large number of calories. This helps reduce fat stored in your body, especially belly fat.",

      "Third, jogging helps increase bone density, especially in the feet and legs. It strengthens the bones so that they can support your body weight more easily. Jogging also makes your muscles stronger.",

      "In addition, jogging may help prevent colds. Some researchers have found that it strengthens the immune system. Therefore, if we spend time jogging every day, we may reduce the risk of catching colds and flu.",

      "In short, we should jog regularly to improve our health.",
    ],
  },
  {
    id: 2,
    title: "A Weekend at the Community Centre",
    level: "Reading 2",
    paragraphs: [
      "Lan is an eighth-grade student. In her free time, she enjoys going to the community centre near her house. She usually goes there on Saturday afternoons with her best friend, Minh.",

      "Lan likes drawing and making paper flowers. Minh prefers playing badminton with other students. Sometimes, volunteers at the centre teach them how to make simple DIY products from old paper and plastic bottles. Lan thinks these activities are useful because she can learn new skills and protect the environment.",

      "After the activities, Lan and Minh often sit together, drink orange juice, and talk about school. On Sundays, Lan usually stays at home. She helps her mother with the housework and reads comic books.",

      "Lan believes that leisure activities are important. They help her relax, make new friends, and feel more confident.",
    ],
  },
];
const trueFalseQuestions = {
  1: [
    {
      statement: "Jogging is only an outdoor leisure activity.",
      answer: false,
    },
    {
      statement: "People who jog regularly may have healthier hearts.",
      answer: true,
    },
    {
      statement: "Jogging cannot help people lose weight.",
      answer: false,
    },
    {
      statement: "Jogging may strengthen the immune system.",
      answer: true,
    },
  ],

  2: [
    {
      statement: "Lan usually visits the community centre on Saturdays.",
      answer: true,
    },
    {
      statement: "Minh prefers drawing and making paper flowers.",
      answer: false,
    },
    {
      statement: "The students sometimes make DIY products from old materials.",
      answer: true,
    },
    {
      statement: "Lan thinks leisure activities are unimportant.",
      answer: false,
    },
  ],
};
const multipleChoiceQuestions = {
  1: [
    {
      question: "What is the main idea of the passage?",
      options: [
        "The benefits of jogging",
        "Different indoor activities",
        "How to play sports",
        "The dangers of exercise",
      ],
      answer: "The benefits of jogging",
    },
    {
      question: "Why is jogging good for the heart?",
      options: [
        "It makes people sleep longer.",
        "It may reduce heart-related diseases.",
        "It helps people eat more.",
        "It makes the body taller.",
      ],
      answer: "It may reduce heart-related diseases.",
    },
    {
      question: "How does jogging help people lose weight?",
      options: [
        "It burns calories and body fat.",
        "It increases belly fat.",
        "It makes people drink more water.",
        "It helps people stay indoors.",
      ],
      answer: "It burns calories and body fat.",
    },
    {
      question: "What system may become stronger through jogging?",
      options: [
        "The transport system",
        "The school system",
        "The immune system",
        "The computer system",
      ],
      answer: "The immune system",
    },
  ],

  2: [
    {
      question: "When does Lan usually go to the community centre?",
      options: [
        "On Saturday afternoons",
        "On Monday mornings",
        "On Friday evenings",
        "On Sunday nights",
      ],
      answer: "On Saturday afternoons",
    },
    {
      question: "What activity does Minh prefer?",
      options: [
        "Drawing pictures",
        "Making paper flowers",
        "Playing badminton",
        "Reading comic books",
      ],
      answer: "Playing badminton",
    },
    {
      question: "What do the volunteers teach the students to make?",
      options: [
        "Simple DIY products",
        "School uniforms",
        "Computer games",
        "Sports equipment",
      ],
      answer: "Simple DIY products",
    },
    {
      question: "How do leisure activities make Lan feel?",
      options: [
        "More tired and worried",
        "More relaxed and confident",
        "More bored and lonely",
        "More nervous at school",
      ],
      answer: "More relaxed and confident",
    },
  ],
};
const vocabularyQuestions = {
  1: [
    {
      question: 'The word "popular" is closest in meaning to:',
      options: [
        "liked by many people",
        "very difficult",
        "not useful",
        "only for children",
      ],
      answer: "liked by many people",
    },
    {
      question: 'The word "regularly" means:',
      options: [
        "again and again at usual times",
        "only once",
        "very slowly",
        "without a plan",
      ],
      answer: "again and again at usual times",
    },
    {
      question: 'The word "stored" is closest in meaning to:',
      options: [
        "kept",
        "removed",
        "washed",
        "changed",
      ],
      answer: "kept",
    },
    {
      question: 'The word "prevent" means:',
      options: [
        "stop something from happening",
        "make something happen faster",
        "forget something completely",
        "study something carefully",
      ],
      answer: "stop something from happening",
    },
  ],

  2: [
    {
      question: 'The word "prefers" means:',
      options: [
        "likes something more",
        "dislikes everything",
        "does something badly",
        "tries something once",
      ],
      answer: "likes something more",
    },
    {
      question: 'The word "volunteers" refers to people who:',
      options: [
        "help without being forced",
        "only play sports",
        "sell school supplies",
        "work only at night",
      ],
      answer: "help without being forced",
    },
    {
      question: 'The word "protect" is closest in meaning to:',
      options: [
        "keep safe",
        "throw away",
        "make dirty",
        "use quickly",
      ],
      answer: "keep safe",
    },
    {
      question: 'The word "confident" means:',
      options: [
        "sure about yourself",
        "very tired",
        "afraid of everyone",
        "unhappy and lonely",
      ],
      answer: "sure about yourself",
    },
  ],
};
const sentenceCompletionQuestions = {
  1: [
    {
      sentence: "Jogging is good for the ______ system.",
      options: ["circulatory", "transport", "education", "computer"],
      answer: "circulatory",
    },
    {
      sentence: "Jogging helps the body burn a large number of ______.",
      options: ["calories", "books", "hours", "games"],
      answer: "calories",
    },
    {
      sentence: "Jogging can make our bones and ______ stronger.",
      options: ["muscles", "clothes", "phones", "shoes"],
      answer: "muscles",
    },
    {
      sentence: "Regular jogging may reduce the risk of colds and ______.",
      options: ["flu", "homework", "traffic", "noise"],
      answer: "flu",
    },
  ],

  2: [
    {
      sentence: "Lan usually visits the community centre with ______.",
      options: ["Minh", "her teacher", "her mother", "a volunteer"],
      answer: "Minh",
    },
    {
      sentence: "Lan enjoys drawing and making ______.",
      options: ["paper flowers", "sports shoes", "computer games", "school bags"],
      answer: "paper flowers",
    },
    {
      sentence: "The students make DIY products from old paper and ______.",
      options: ["plastic bottles", "newspapers only", "wooden tables", "school books"],
      answer: "plastic bottles",
    },
    {
      sentence: "Leisure activities help Lan feel more ______.",
      options: ["confident", "worried", "lonely", "tired"],
      answer: "confident",
    },
  ],
};
function Reading1Page({ onBack }) {
    const [activeReading, setActiveReading] = useState(1);
    const [trueFalseAnswers, setTrueFalseAnswers] = useState({});
const [trueFalseFeedback, setTrueFalseFeedback] = useState("");
const [trueFalseScore, setTrueFalseScore] = useState(null);
const [multipleChoiceAnswers, setMultipleChoiceAnswers] = useState({});
const [multipleChoiceFeedback, setMultipleChoiceFeedback] = useState("");
const [multipleChoiceScore, setMultipleChoiceScore] = useState(null);
const [vocabularyAnswers, setVocabularyAnswers] = useState({});
const [vocabularyFeedback, setVocabularyFeedback] = useState("");
const [vocabularyScore, setVocabularyScore] = useState(null);
const [sentenceCompletionAnswers, setSentenceCompletionAnswers] =
  useState({});
const [sentenceCompletionFeedback, setSentenceCompletionFeedback] =
  useState("");
const [sentenceCompletionScore, setSentenceCompletionScore] =
  useState(null);

const selectedPassage = readingPassages.find(
  (passage) => passage.id === activeReading
);
const selectedTrueFalseQuestions = trueFalseQuestions[activeReading];
const selectedMultipleChoiceQuestions =
  multipleChoiceQuestions[activeReading];
  const selectedVocabularyQuestions =
  vocabularyQuestions[activeReading];
 const selectedSentenceCompletionQuestions =
  sentenceCompletionQuestions[activeReading]; 

const checkTrueFalseAnswers = () => {
  if (
    Object.keys(trueFalseAnswers).length <
    selectedTrueFalseQuestions.length
  ) {
    setTrueFalseFeedback("Please answer all questions first.");
    setTrueFalseScore(null);
    return;
  }

  const result = selectedTrueFalseQuestions.reduce(
    (total, question, index) =>
      trueFalseAnswers[index] === question.answer
        ? total + 1
        : total,
    0
  );

  setTrueFalseScore(result);

  if (result === selectedTrueFalseQuestions.length) {
    setTrueFalseFeedback("✅ Excellent! All answers are correct.");
  } else {
    setTrueFalseFeedback(
      `You got ${result}/${selectedTrueFalseQuestions.length} correct.`
    );
  }
};
const checkMultipleChoiceAnswers = () => {
  if (
    Object.keys(multipleChoiceAnswers).length <
    selectedMultipleChoiceQuestions.length
  ) {
    setMultipleChoiceFeedback("Please answer all questions first.");
    setMultipleChoiceScore(null);
    return;
  }

  const result = selectedMultipleChoiceQuestions.reduce(
    (total, question, index) =>
      multipleChoiceAnswers[index] === question.answer
        ? total + 1
        : total,
    0
  );

  setMultipleChoiceScore(result);

  if (result === selectedMultipleChoiceQuestions.length) {
    setMultipleChoiceFeedback("✅ Excellent! All answers are correct.");
  } else {
    setMultipleChoiceFeedback(
      `You got ${result}/${selectedMultipleChoiceQuestions.length} correct.`
    );
  }
};
const checkVocabularyAnswers = () => {
  if (
    Object.keys(vocabularyAnswers).length <
    selectedVocabularyQuestions.length
  ) {
    setVocabularyFeedback("Please answer all questions first.");
    setVocabularyScore(null);
    return;
  }

  const result = selectedVocabularyQuestions.reduce(
    (total, question, index) =>
      vocabularyAnswers[index] === question.answer
        ? total + 1
        : total,
    0
  );

  setVocabularyScore(result);

  if (result === selectedVocabularyQuestions.length) {
    setVocabularyFeedback("✅ Excellent! All answers are correct.");
  } else {
    setVocabularyFeedback(
      `You got ${result}/${selectedVocabularyQuestions.length} correct.`
    );
  }
};
const checkSentenceCompletionAnswers = () => {
  if (
    Object.keys(sentenceCompletionAnswers).length <
    selectedSentenceCompletionQuestions.length
  ) {
    setSentenceCompletionFeedback("Please answer all questions first.");
    setSentenceCompletionScore(null);
    return;
  }

  const result = selectedSentenceCompletionQuestions.reduce(
    (total, question, index) =>
      sentenceCompletionAnswers[index] === question.answer
        ? total + 1
        : total,
    0
  );

  setSentenceCompletionScore(result);

  if (result === selectedSentenceCompletionQuestions.length) {
    setSentenceCompletionFeedback(
      "✅ Excellent! All answers are correct."
    );
  } else {
    setSentenceCompletionFeedback(
      `You got ${result}/${selectedSentenceCompletionQuestions.length} correct.`
    );
  }
};
  return (
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#47504D]">
      <Grade8AudioPanel
        title="Reading Audio · Unit 1"
        subtitle="Choose the passage, select an English voice, and listen at a clear speed."
        items={
          readingPassages.map((passage) => ({
              label: passage.title,
              text: passage.paragraphs.join(" "),
            }))
        }
      />
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 rounded-xl border border-[#DADCDC] bg-white px-4 py-2 font-semibold text-[#5D6965] transition hover:bg-[#F7F4F2]"
        >
          ← Back to Unit 1
        </button>

        <section className="rounded-3xl border border-[#D9E9E4] bg-[#F6F9F8] p-6 md:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#437868]">
            Unit 1 • Reading
          </p>

          <h1 className="mt-3 text-3xl font-black text-[#353B39] md:text-5xl">
            Leisure Activities
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-[#73827D] md:text-lg">
            Read the passage, learn useful words, and answer the questions.
          </p>
        </section>

        <section className="mt-6 grid gap-3 sm:grid-cols-2">
  {readingPassages.map((passage) => (
    <button
      key={passage.id}
      type="button"
     onClick={() => {
  setActiveReading(passage.id);

  setTrueFalseAnswers({});
  setTrueFalseFeedback("");
  setTrueFalseScore(null);

  setMultipleChoiceAnswers({});
  setMultipleChoiceFeedback("");
  setMultipleChoiceScore(null);

  setVocabularyAnswers({});
  setVocabularyFeedback("");
  setVocabularyScore(null);

  setSentenceCompletionAnswers({});
  setSentenceCompletionFeedback("");
  setSentenceCompletionScore(null);
}} 
      className={`rounded-2xl border p-5 text-left transition ${
        activeReading === passage.id
          ? "border-[#459A80] bg-[#459A80] text-white"
          : "border-[#E8EAE9] bg-white text-[#5D6965] hover:border-[#BEDBD2]"
      }`}
    >
      <span className="block text-xs font-bold uppercase tracking-wider opacity-75">
        {passage.level}
      </span>

      <span className="mt-2 block text-lg font-black">
        {passage.title}
      </span>
    </button>
  ))}
</section>
        <section className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <article className="rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-[#437868]">
              Reading Passage
            </p>

            <h2 className="mt-2 text-2xl font-black text-[#353B39]">
  {selectedPassage.title}
</h2>

            {selectedPassage.paragraphs.map((paragraph, index) => (
  <p key={index}>{paragraph}</p>
))}
          </article>

          <aside className="rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-[#9C6846]">
              Reading Skills
            </p>

            <div className="mt-5 space-y-3">
              {[
                "Read for the main idea",
                "Find specific information",
                "Guess meaning from context",
                "Check your answers",
              ].map((skill, index) => (
                <div
                  key={skill}
                  className="flex items-center gap-3 rounded-2xl bg-[#F9F7F6] p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1EDEB] font-black text-[#755642]">
                    {index + 1}
                  </span>

                  <p className="font-semibold text-[#5D6965]">{skill}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>
        <section className="mt-6 rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
  <div className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-[#437868]">
        Exercise 1
      </p>

      <h2 className="mt-2 text-2xl font-black text-[#353B39]">
        True or False
      </h2>

      <p className="mt-2 text-[#929E9A]">
        Read each statement and choose the correct answer.
      </p>
    </div>

    {trueFalseScore !== null && (
      <div className="rounded-xl bg-[#F6F9F8] px-4 py-2 font-bold text-[#437868]">
        Score: {trueFalseScore}/{selectedTrueFalseQuestions.length}
      </div>
    )}
  </div>

  <div className="mt-6 space-y-4">
    {selectedTrueFalseQuestions.map((question, index) => (
      <div
        key={question.statement}
        className="rounded-2xl border border-[#E8EAE9] bg-[#F9F7F6] p-5"
      >
        <p className="font-bold text-[#353B39]">
          {index + 1}. {question.statement}
        </p>

        <div className="mt-4 flex gap-3">
          {[true, false].map((answer) => (
            <button
              key={String(answer)}
              type="button"
              onClick={() => {
                setTrueFalseAnswers((previousAnswers) => ({
                  ...previousAnswers,
                  [index]: answer,
                }));

                setTrueFalseFeedback("");
                setTrueFalseScore(null);
              }}
              className={`rounded-xl border px-5 py-2 font-bold transition ${
                trueFalseAnswers[index] === answer
                  ? "border-[#459A80] bg-[#459A80] text-white"
                  : "border-[#DADCDC] bg-white text-[#5D6965] hover:border-[#8CC7B5]"
              }`}
            >
              {answer ? "True" : "False"}
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>

  {trueFalseFeedback && (
    <p className="mt-5 rounded-2xl bg-[#F7F4F2] p-4 font-semibold text-[#5D6965]">
      {trueFalseFeedback}
    </p>
  )}

  <button
    type="button"
    onClick={checkTrueFalseAnswers}
    className="mt-6 rounded-xl bg-[#459A80] px-6 py-3 font-bold text-white transition hover:bg-[#437868]"
  >
    Check Answers
  </button>
</section>
<section className="mt-6 rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
  <div className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-[#437868]">
        Exercise 2
      </p>

      <h2 className="mt-2 text-2xl font-black text-[#353B39]">
        Multiple Choice
      </h2>

      <p className="mt-2 text-[#929E9A]">
        Choose the best answer for each question.
      </p>
    </div>

    {multipleChoiceScore !== null && (
      <div className="rounded-xl bg-[#F6F9F8] px-4 py-2 font-bold text-[#437868]">
        Score: {multipleChoiceScore}/
        {selectedMultipleChoiceQuestions.length}
      </div>
    )}
  </div>

  <div className="mt-6 space-y-5">
    {selectedMultipleChoiceQuestions.map((question, questionIndex) => (
      <div
        key={question.question}
        className="rounded-2xl border border-[#E8EAE9] bg-[#F9F7F6] p-5"
      >
        <p className="font-bold text-[#353B39]">
          {questionIndex + 1}. {question.question}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setMultipleChoiceAnswers((previousAnswers) => ({
                  ...previousAnswers,
                  [questionIndex]: option,
                }));

                setMultipleChoiceFeedback("");
                setMultipleChoiceScore(null);
              }}
              className={`rounded-xl border p-3 text-left font-semibold transition ${
                multipleChoiceAnswers[questionIndex] === option
                  ? "border-[#459A80] bg-[#459A80] text-white"
                  : "border-[#DADCDC] bg-white text-[#5D6965] hover:border-[#8CC7B5]"
              }`}
            >
              {String.fromCharCode(65 + optionIndex)}. {option}
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>

  {multipleChoiceFeedback && (
    <p className="mt-5 rounded-2xl bg-[#F7F4F2] p-4 font-semibold text-[#5D6965]">
      {multipleChoiceFeedback}
    </p>
  )}

  <button
    type="button"
    onClick={checkMultipleChoiceAnswers}
    className="mt-6 rounded-xl bg-[#459A80] px-6 py-3 font-bold text-white transition hover:bg-[#437868]"
  >
    Check Answers
  </button>
</section>
<section className="mt-6 rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
  <div className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-[#755642]">
        Exercise 3
      </p>

      <h2 className="mt-2 text-2xl font-black text-[#353B39]">
        Vocabulary in Context
      </h2>

      <p className="mt-2 text-[#929E9A]">
        Choose the meaning that best matches the word in the passage.
      </p>
    </div>

    {vocabularyScore !== null && (
      <div className="rounded-xl bg-[#F7F4F2] px-4 py-2 font-bold text-[#755642]">
        Score: {vocabularyScore}/{selectedVocabularyQuestions.length}
      </div>
    )}
  </div>

  <div className="mt-6 space-y-5">
    {selectedVocabularyQuestions.map((question, questionIndex) => (
      <div
        key={question.question}
        className="rounded-2xl border border-[#E8EAE9] bg-[#F9F7F6] p-5"
      >
        <p className="font-bold text-[#353B39]">
          {questionIndex + 1}. {question.question}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setVocabularyAnswers((previousAnswers) => ({
                  ...previousAnswers,
                  [questionIndex]: option,
                }));

                setVocabularyFeedback("");
                setVocabularyScore(null);
              }}
              className={`rounded-xl border p-3 text-left font-semibold transition ${
                vocabularyAnswers[questionIndex] === option
                  ? "border-[#9C6846] bg-[#9C6846] text-white"
                  : "border-[#DADCDC] bg-white text-[#5D6965] hover:border-[#BF977D]"
              }`}
            >
              {String.fromCharCode(65 + optionIndex)}. {option}
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>

  {vocabularyFeedback && (
    <p className="mt-5 rounded-2xl bg-[#F7F4F2] p-4 font-semibold text-[#5D6965]">
      {vocabularyFeedback}
    </p>
  )}

  <button
    type="button"
    onClick={checkVocabularyAnswers}
    className="mt-6 rounded-xl bg-[#9C6846] px-6 py-3 font-bold text-white transition hover:bg-[#755642]"
  >
    Check Answers
  </button>
</section>
<section className="mt-6 rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
  <div className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-[#437868]">
        Exercise 4
      </p>

      <h2 className="mt-2 text-2xl font-black text-[#353B39]">
        Complete the Sentences
      </h2>

      <p className="mt-2 text-[#929E9A]">
        Choose the correct word or phrase to complete each sentence.
      </p>
    </div>

    {sentenceCompletionScore !== null && (
      <div className="rounded-xl bg-[#F6F9F8] px-4 py-2 font-bold text-[#437868]">
        Score: {sentenceCompletionScore}/
        {selectedSentenceCompletionQuestions.length}
      </div>
    )}
  </div>

  <div className="mt-6 space-y-5">
    {selectedSentenceCompletionQuestions.map(
      (question, questionIndex) => (
        <div
          key={question.sentence}
          className="rounded-2xl border border-[#E8EAE9] bg-[#F9F7F6] p-5"
        >
          <p className="font-bold text-[#353B39]">
            {questionIndex + 1}. {question.sentence}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {question.options.map((option, optionIndex) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setSentenceCompletionAnswers((previousAnswers) => ({
                    ...previousAnswers,
                    [questionIndex]: option,
                  }));

                  setSentenceCompletionFeedback("");
                  setSentenceCompletionScore(null);
                }}
                className={`rounded-xl border p-3 text-left font-semibold transition ${
                  sentenceCompletionAnswers[questionIndex] === option
                    ? "border-[#459A80] bg-[#459A80] text-white"
                    : "border-[#DADCDC] bg-white text-[#5D6965] hover:border-[#8CC7B5]"
                }`}
              >
                {String.fromCharCode(65 + optionIndex)}. {option}
              </button>
            ))}
          </div>
        </div>
      )
    )}
  </div>

  {sentenceCompletionFeedback && (
    <p className="mt-5 rounded-2xl bg-[#F7F4F2] p-4 font-semibold text-[#5D6965]">
      {sentenceCompletionFeedback}
    </p>
  )}

  <button
    type="button"
    onClick={checkSentenceCompletionAnswers}
    className="mt-6 rounded-xl bg-[#459A80] px-6 py-3 font-bold text-white transition hover:bg-[#437868]"
  >
    Check Answers
  </button>
</section>
      </div>
    </main>
  );
}

export default Reading1Page;