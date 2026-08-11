import { useMemo, useState } from "react";

const grammarRules = [
  {
    title: "Short Adverbs",
    icon: "⚡",
    rule: "Add -er to short adverbs.",
    structure: "S + V + adverb-er + than + ...",
    examples: [
      {
        english: "Tom runs faster than Nam.",
        vietnamese: "Tom chạy nhanh hơn Nam.",
      },
      {
        english: "Farmers work harder during harvest time.",
        vietnamese: "Nông dân làm việc chăm chỉ hơn vào mùa thu hoạch.",
      },
      {
        english: "My brother arrived earlier than me.",
        vietnamese: "Anh trai tôi đến sớm hơn tôi.",
      },
    ],
    note: "Common short adverbs: fast, hard, early, late, near.",
  },
  {
    title: "Long Adverbs",
    icon: "🌿",
    rule: "Use more before long adverbs.",
    structure: "S + V + more + adverb + than + ...",
    examples: [
      {
        english: "Lan speaks more clearly than Mai.",
        vietnamese: "Lan nói rõ ràng hơn Mai.",
      },
      {
        english: "The farmer drives more carefully than his son.",
        vietnamese: "Người nông dân lái xe cẩn thận hơn con trai mình.",
      },
      {
        english: "People here live more peacefully than people in the city.",
        vietnamese:
          "Người dân ở đây sống yên bình hơn người dân thành phố.",
      },
    ],
    note: "Common long adverbs: carefully, slowly, clearly, beautifully, peacefully.",
  },
  {
    title: "Irregular Adverbs",
    icon: "⭐",
    rule: "Some adverbs have special comparative forms.",
    structure: "Learn these special forms.",
    irregulars: [
      { adverb: "well", comparative: "better", meaning: "tốt hơn" },
      { adverb: "badly", comparative: "worse", meaning: "tệ hơn" },
      { adverb: "far", comparative: "farther / further", meaning: "xa hơn" },
      { adverb: "little", comparative: "less", meaning: "ít hơn" },
      { adverb: "much", comparative: "more", meaning: "nhiều hơn" },
    ],
    examples: [
      {
        english: "Lan sings better than Hoa.",
        vietnamese: "Lan hát hay hơn Hoa.",
      },
      {
        english: "He did the test worse than his friend.",
        vietnamese: "Cậu ấy làm bài kiểm tra tệ hơn bạn mình.",
      },
    ],
    note: "Do not add -er or use more with these irregular forms.",
  },
];

const practiceQuestions = [
  {
    group: "Exercise 1: Choose the correct form",
    question: "My brother runs ______ than me.",
    options: ["faster", "more fast", "fastly"],
    answer: "faster",
  },
  {
    group: "Exercise 1: Choose the correct form",
    question: "Farmers work ______ during harvest time.",
    options: ["harder", "more hard", "hardlier"],
    answer: "harder",
  },
  {
    group: "Exercise 1: Choose the correct form",
    question: "Lan speaks English ______ than Mai.",
    options: ["more fluently", "fluenter", "more fluent"],
    answer: "more fluently",
  },
  {
    group: "Exercise 1: Choose the correct form",
    question: "The bus arrived ______ than we expected.",
    options: ["earlier", "more early", "earlyer"],
    answer: "earlier",
  },
  {
    group: "Exercise 2: Complete the sentence",
    question: "My father drives ______ than my uncle.",
    options: ["more carefully", "carefullier", "more careful"],
    answer: "more carefully",
  },
  {
    group: "Exercise 2: Complete the sentence",
    question: "Hoa did the test ______ than Lan.",
    options: ["better", "more well", "weller"],
    answer: "better",
  },
  {
    group: "Exercise 2: Complete the sentence",
    question: "The old tractor moves ______ than the new one.",
    options: ["more slowly", "slowlier", "more slow"],
    answer: "more slowly",
  },
  {
    group: "Exercise 2: Complete the sentence",
    question: "Today he worked ______ than yesterday.",
    options: ["worse", "more badly", "badlier"],
    answer: "worse",
  },
];

function Grammar2Page({ onBack, onComplete }) {
  const [mode, setMode] = useState("learn");
  const [ruleIndex, setRuleIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const currentRule = grammarRules[ruleIndex];

  const score = useMemo(() => {
    return practiceQuestions.reduce((total, question, index) => {
      return total + (answers[index] === question.answer ? 1 : 0);
    }, 0);
  }, [answers]);

  const selectAnswer = (questionIndex, option) => {
    if (submitted) return;

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionIndex]: option,
    }));
  };

  const resetPractice = () => {
    setAnswers({});
    setSubmitted(false);
  };


  const submitPractice = () => {
    if (Object.keys(answers).length < practiceQuestions.length) return;
    setSubmitted(true);
    if (onComplete) {
      onComplete({
        correctAnswers: score,
        totalQuestions: practiceQuestions.length,
      });
    }
  };

  const exerciseOne = practiceQuestions.slice(0, 4);
  const exerciseTwo = practiceQuestions.slice(4, 8);

  const renderExercise = (questions, startingIndex) => {
    return (
      <section className="rounded-3xl border border-[#D9E9E4] bg-white p-5">
        <h3 className="mb-5 text-xl font-bold text-[#2D4F45]">
          {questions[0].group}
        </h3>

        <div className="space-y-5">
          {questions.map((question, localIndex) => {
            const questionIndex = startingIndex + localIndex;
            const studentAnswer = answers[questionIndex];

            return (
              <div
                key={question.question}
                className="rounded-2xl border border-[#E8EAE9] bg-[#F9F7F6] p-4"
              >
                <p className="mb-3 font-semibold text-[#47504D]">
                  {localIndex + 1}. {question.question}
                </p>

                <div className="grid gap-2 sm:grid-cols-3">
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
                        className={`rounded-xl border px-3 py-3 text-left font-medium transition ${buttonClass}`}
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
      </section>
    );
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
            Comparative Forms of Adverbs
          </h1>

          <p className="mt-2 text-[#73827D]">
            Learn how to compare the way two actions are performed.
          </p>
        </header>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode("learn")}
            className={`rounded-2xl px-4 py-3 font-bold ${
              mode === "learn"
                ? "bg-[#459A80] text-white"
                : "border border-[#D9E9E4] bg-white text-[#386356]"
            }`}
          >
            📘 Learn Grammar
          </button>

          <button
            type="button"
            onClick={() => setMode("practice")}
            className={`rounded-2xl px-4 py-3 font-bold ${
              mode === "practice"
                ? "bg-[#459A80] text-white"
                : "border border-[#D9E9E4] bg-white text-[#386356]"
            }`}
          >
            ✏️ Quick Practice
          </button>
        </div>

        {mode === "learn" && (
          <>
            <section className="mb-5 rounded-3xl border border-[#E0D2C9] bg-[#F7F4F2] p-5">
              <h2 className="text-xl font-bold text-[#4B372A]">
                What is an adverb?
              </h2>

              <p className="mt-2 text-[#5D6965]">
                An adverb tells us how an action happens.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-4">
                  <p className="font-semibold text-[#47504D]">
                    The farmer works hard.
                  </p>
                  <p className="mt-1 text-[#73827D]">
                    Người nông dân làm việc chăm chỉ.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4">
                  <p className="font-semibold text-[#47504D]">
                    The tractor moves slowly.
                  </p>
                  <p className="mt-1 text-[#73827D]">
                    Chiếc máy kéo di chuyển chậm.
                  </p>
                </div>
              </div>
            </section>

            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              {grammarRules.map((rule, index) => (
                <button
                  key={rule.title}
                  type="button"
                  onClick={() => setRuleIndex(index)}
                  className={`rounded-2xl border p-4 text-left ${
                    ruleIndex === index
                      ? "border-[#59B499] bg-[#EEF3F2]"
                      : "border-[#E8EAE9] bg-white"
                  }`}
                >
                  <span className="text-2xl">{rule.icon}</span>
                  <p className="mt-2 font-bold text-[#47504D]">
                    {rule.title}
                  </p>
                </button>
              ))}
            </div>

            <section className="rounded-3xl border border-[#D9E9E4] bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{currentRule.icon}</span>

                <div>
                  <h2 className="text-2xl font-bold text-[#2D4F45]">
                    {currentRule.title}
                  </h2>
                  <p className="mt-1 text-[#73827D]">
                    {currentRule.rule}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-[#F6F9F8] p-4">
                <p className="text-sm font-bold uppercase text-[#437868]">
                  Structure
                </p>
                <p className="mt-2 text-lg font-bold text-[#353B39]">
                  {currentRule.structure}
                </p>
              </div>

              {currentRule.irregulars && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-[#E8EAE9]">
                  <div className="grid grid-cols-3 bg-[#F7F4F2] p-3 font-bold text-[#47504D]">
                    <span>Adverb</span>
                    <span>Comparative</span>
                    <span>Meaning</span>
                  </div>

                  {currentRule.irregulars.map((item) => (
                    <div
                      key={item.adverb}
                      className="grid grid-cols-3 border-t border-[#E8EAE9] p-3"
                    >
                      <span>{item.adverb}</span>
                      <span className="font-bold text-[#386356]">
                        {item.comparative}
                      </span>
                      <span>{item.meaning}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 space-y-3">
                <h3 className="text-lg font-bold text-[#47504D]">
                  Examples
                </h3>

                {currentRule.examples.map((example) => (
                  <div
                    key={example.english}
                    className="rounded-2xl border border-[#D9E9E4] bg-[#F6F9F8] p-4"
                  >
                    <p className="font-semibold text-[#47504D]">
                      {example.english}
                    </p>
                    <p className="mt-1 text-[#73827D]">
                      {example.vietnamese}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-[#F7F4F2] p-4">
                <p className="font-bold text-[#4B372A]">Remember</p>
                <p className="mt-1 text-[#5D6965]">
                  {currentRule.note}
                </p>
              </div>
            </section>
          </>
        )}

        {mode === "practice" && (
          <section className="space-y-6">
            <div className="rounded-3xl border border-[#D9E9E4] bg-[#F6F9F8] p-5">
              <h2 className="text-2xl font-bold text-[#2D4F45]">
                Quick Grammar Practice
              </h2>
              <p className="mt-2 text-[#386356]">
                Two short exercises with four questions each.
              </p>
            </div>

            {renderExercise(exerciseOne, 0)}
            {renderExercise(exerciseTwo, 4)}

            <div className="rounded-3xl border border-[#E0D2C9] bg-white p-5">
              {!submitted ? (
                <button
                  type="button"
                  onClick={submitPractice}
                  disabled={
                    Object.keys(answers).length < practiceQuestions.length
                  }
                  className="w-full rounded-2xl bg-[#B37A56] px-5 py-4 text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check My Answers
                </button>
              ) : (
                <div className="text-center">
                  <p className="text-lg font-semibold text-[#73827D]">
                    Your score
                  </p>

                  <p className="mt-1 text-4xl font-bold text-[#437868]">
                    {score} / {practiceQuestions.length}
                  </p>

                  <p className="mt-2 font-semibold text-[#5D6965]">
                    {score >= 7
                      ? "Excellent work! 🌟"
                      : score >= 5
                      ? "Good job! Keep practising. 👍"
                      : "Review the rules and try again. 🌱"}
                  </p>

                  <button
                    type="button"
                    onClick={resetPractice}
                    className="mt-4 rounded-xl bg-[#459A80] px-6 py-3 font-bold text-white"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default Grammar2Page;