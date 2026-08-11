import { useMemo, useState } from "react";

const sentenceQuestions = [
  {
    question: "Choose the best opening sentence.",
    options: [
      "I would like to describe life in the countryside.",
      "Yesterday is a beautiful day.",
      "The countryside are very peaceful.",
    ],
    answer: "I would like to describe life in the countryside.",
  },
  {
    question: "Choose the correct sentence.",
    options: [
      "The air is fresh and the fields are vast.",
      "The air are fresh and the field is vast.",
      "The air fresh and fields vast.",
    ],
    answer: "The air is fresh and the fields are vast.",
  },
  {
    question: "Choose a sentence about countryside activities.",
    options: [
      "Farmers cultivate rice and feed cattle.",
      "Farmers drives buses in the city.",
      "Farmers are watching skyscrapers.",
    ],
    answer: "Farmers cultivate rice and feed cattle.",
  },
  {
    question: "Choose the best closing sentence.",
    options: [
      "I enjoy the peaceful and friendly countryside.",
      "The countryside because very beautiful.",
      "I enjoying countryside yesterday.",
    ],
    answer: "I enjoy the peaceful and friendly countryside.",
  },
];

const usefulWords = [
  "peaceful",
  "picturesque",
  "fresh air",
  "vast fields",
  "paddy fields",
  "hospitable",
  "friendly",
  "cultivate rice",
  "feed cattle",
  "harvest crops",
];

const sentenceStarters = [
  "I would like to describe...",
  "In the countryside, there are...",
  "People often...",
  "I like the countryside because...",
];

const sampleParagraph = `I would like to describe life in the countryside. The air is fresh, and there are vast paddy fields around the village. Local people are friendly and hospitable. Farmers cultivate rice, feed cattle, and harvest crops. I like the countryside because it is peaceful and picturesque.`;

function Writing2Page({ onBack }) {
  const [mode, setMode] = useState("prepare");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [paragraph, setParagraph] = useState("");
  const [showSample, setShowSample] = useState(false);

  const score = useMemo(() => {
    return sentenceQuestions.reduce((total, question, index) => {
      return total + (answers[index] === question.answer ? 1 : 0);
    }, 0);
  }, [answers]);

  const wordCount = useMemo(() => {
    const cleanedText = paragraph.trim();

    if (!cleanedText) return 0;

    return cleanedText.split(/\s+/).length;
  }, [paragraph]);

  const selectAnswer = (questionIndex, option) => {
    if (submitted) return;

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionIndex]: option,
    }));
  };

  const resetPreparation = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#F6F9F8] px-4 py-6 text-[#353B39]">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 rounded-3xl border border-[#D9E9E4] bg-white p-5">
          <button
            type="button"
            onClick={onBack}
            className="mb-4 rounded-xl border border-[#DADCDC] bg-white px-4 py-2 font-semibold text-[#5D6965]"
          >
            ← Back to Unit 2
          </button>

          <p className="font-semibold text-[#437868]">
            Unit 2 · Life in the Countryside
          </p>

          <h1 className="mt-1 text-3xl font-bold text-[#353B39]">
            Writing
          </h1>

          <p className="mt-2 text-[#73827D]">
            Prepare useful sentences and write a short paragraph.
          </p>
        </header>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode("prepare")}
            className={`rounded-2xl px-4 py-3 font-bold ${
              mode === "prepare"
                ? "bg-[#459A80] text-white"
                : "border border-[#D9E9E4] bg-white text-[#386356]"
            }`}
          >
            🧩 Prepare Sentences
          </button>

          <button
            type="button"
            onClick={() => setMode("write")}
            className={`rounded-2xl px-4 py-3 font-bold ${
              mode === "write"
                ? "bg-[#459A80] text-white"
                : "border border-[#D9E9E4] bg-white text-[#386356]"
            }`}
          >
            ✍️ Guided Writing
          </button>
        </div>

        {mode === "prepare" && (
          <section className="space-y-6">
            <div className="rounded-3xl border border-[#D9E9E4] bg-[#EEF3F2] p-5">
              <h2 className="text-2xl font-bold text-[#2D4F45]">
                Prepare Your Ideas
              </h2>

              <p className="mt-2 text-[#386356]">
                Choose the best sentence in each question.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D9E9E4] bg-white p-5">
              <div className="space-y-5">
                {sentenceQuestions.map((question, questionIndex) => {
                  const studentAnswer = answers[questionIndex];

                  return (
                    <div
                      key={question.question}
                      className="rounded-2xl border border-[#E8EAE9] bg-[#F9F7F6] p-4"
                    >
                      <p className="mb-3 font-semibold text-[#47504D]">
                        {questionIndex + 1}. {question.question}
                      </p>

                      <div className="space-y-2">
                        {question.options.map((option) => {
                          const isSelected = studentAnswer === option;
                          const isCorrect =
                            submitted && option === question.answer;
                          const isWrong =
                            submitted &&
                            isSelected &&
                            option !== question.answer;

                          let buttonClass =
                            "border-[#E8EAE9] bg-white text-[#5D6965]";

                          if (isSelected) {
                            buttonClass =
                              "border-[#59B499] bg-[#F6F9F8] text-[#386356]";
                          }

                          if (isCorrect) {
                            buttonClass =
                              "border-[#59B499] bg-[#F6F9F8] text-[#386356]";
                          }

                          if (isWrong) {
                            buttonClass =
                              "border-[#B37A56] bg-[#F7F4F2] text-[#5F4535]";
                          }

                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                selectAnswer(questionIndex, option)
                              }
                              className={`w-full rounded-xl border px-4 py-3 text-left font-medium transition ${buttonClass}`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>

                      {submitted && (
                        <p
                          className={`mt-3 font-semibold ${
                            studentAnswer === question.answer
                              ? "text-[#437868]"
                              : "text-[#755642]"
                          }`}
                        >
                          {studentAnswer === question.answer
                            ? "✓ Correct!"
                            : `Correct answer: ${question.answer}`}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E0D2C9] bg-[#F7F4F2] p-4">
                {!submitted ? (
                  <button
                    type="button"
                    onClick={() => setSubmitted(true)}
                    disabled={
                      Object.keys(answers).length <
                      sentenceQuestions.length
                    }
                    className="w-full rounded-xl bg-[#B37A56] px-5 py-4 text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check My Answers
                  </button>
                ) : (
                  <div className="text-center">
                    <p className="font-semibold text-[#73827D]">
                      Your score
                    </p>

                    <p className="mt-1 text-4xl font-bold text-[#437868]">
                      {score} / 4
                    </p>

                    <p className="mt-2 font-semibold text-[#5D6965]">
                      {score === 4
                        ? "Excellent! You are ready to write. 🌟"
                        : "Good try! Review the sentences once more. 🌱"}
                    </p>

                    <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={resetPreparation}
                        className="rounded-xl border border-[#BEDBD2] bg-white px-6 py-3 font-bold text-[#437868]"
                      >
                        Try Again
                      </button>

                      <button
                        type="button"
                        onClick={() => setMode("write")}
                        className="rounded-xl bg-[#459A80] px-6 py-3 font-bold text-white"
                      >
                        Start Writing →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {mode === "write" && (
          <section className="space-y-6">
            <div className="rounded-3xl border border-[#D9E9E4] bg-[#F6F9F8] p-5">
              <h2 className="text-2xl font-bold text-[#2D4F45]">
                Write About Life in the Countryside
              </h2>

              <p className="mt-2 text-[#386356]">
                Write a short paragraph of about 50–70 words.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-[#D9E9E4] bg-white p-5">
                <h3 className="text-xl font-bold text-[#2D4F45]">
                  Sentence Starters
                </h3>

                <div className="mt-4 space-y-3">
                  {sentenceStarters.map((starter, index) => (
                    <div
                      key={starter}
                      className="rounded-xl bg-[#F6F9F8] p-3 font-medium text-[#47504D]"
                    >
                      {index + 1}. {starter}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E0D2C9] bg-white p-5">
                <h3 className="text-xl font-bold text-[#4B372A]">
                  Useful Words
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {usefulWords.map((word) => (
                    <span
                      key={word}
                      className="rounded-full bg-[#F1EDEB] px-3 py-2 font-semibold text-[#4B372A]"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#D9E9E4] bg-white p-5">
              <label
                htmlFor="student-paragraph"
                className="text-xl font-bold text-[#2D4F45]"
              >
                My Paragraph
              </label>

              <p className="mt-1 text-[#73827D]">
                Use at least three useful words from the word bank.
              </p>

              <textarea
                id="student-paragraph"
                value={paragraph}
                onChange={(event) => setParagraph(event.target.value)}
                rows={9}
                placeholder="I would like to describe life in the countryside..."
                className="mt-4 w-full rounded-2xl border border-[#DADCDC] bg-[#F9F7F6] p-4 text-lg leading-8 text-[#47504D] outline-none focus:border-[#59B499]"
              />

              <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p
                  className={`font-semibold ${
                    wordCount >= 50 && wordCount <= 70
                      ? "text-[#437868]"
                      : "text-[#73827D]"
                  }`}
                >
                  Word count: {wordCount}
                </p>

                <p className="text-sm font-semibold text-[#929E9A]">
                  Suggested length: 50–70 words
                </p>
              </div>

              {paragraph.trim() && (
                <div className="mt-5 rounded-2xl bg-[#F6F9F8] p-4">
                  <p className="font-bold text-[#2D4F45]">
                    Writing progress
                  </p>

                  <p className="mt-2 text-[#5D6965]">
                    {wordCount < 30
                      ? "Good start! Add one or two more details."
                      : wordCount < 50
                      ? "Well done! Add a closing sentence."
                      : wordCount <= 70
                      ? "Excellent length! Check spelling and punctuation."
                      : "Your paragraph is complete. Try to make it a little shorter."}
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#E8EAE9] bg-white p-5">
              <button
                type="button"
                onClick={() => setShowSample(!showSample)}
                className="w-full rounded-xl bg-[#47504D] px-5 py-3 font-bold text-white"
              >
                {showSample ? "Hide Sample Paragraph" : "View Sample Paragraph"}
              </button>

              {showSample && (
                <div className="mt-4 rounded-2xl bg-[#F9F7F6] p-5">
                  <p className="font-bold text-[#353B39]">
                    Sample Paragraph
                  </p>

                  <p className="mt-3 text-lg leading-8 text-[#5D6965]">
                    {sampleParagraph}
                  </p>

                  <p className="mt-3 text-sm font-semibold text-[#929E9A]">
                    Read the sample for ideas, but write your own paragraph.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default Writing2Page;