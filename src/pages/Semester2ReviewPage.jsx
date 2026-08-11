import { useMemo, useState } from "react";

import { ChoiceButton, ResultPanel } from "../components/Semester2ActivityFrame";
import { SEMESTER2_UNITS } from "../data/semester2Units";
import { saveActivityProgress } from "../services/progressService";

function makeOptions(correct, distractors, index) {
  const raw = [correct, ...distractors.filter((item) => item !== correct)].slice(0, 3);
  const shift = index % raw.length;
  const options = [...raw.slice(shift), ...raw.slice(0, shift)];
  return { options, answer: options.indexOf(correct) };
}

function buildVocabularyQuestions(units) {
  return units.flatMap((unit) => unit.words.slice(0, 10).map((word, index) => {
    const allWords = units.flatMap((item) => item.words);
    const globalIndex = allWords.findIndex((item) => item.word === word.word);
    const distractors = [allWords[(globalIndex + 11) % allWords.length].meaning, allWords[(globalIndex + 23) % allWords.length].meaning];
    return { prompt: `${word.word} (${word.phonetic})`, unit: unit.number, ...makeOptions(word.meaning, distractors, index + unit.number) };
  }));
}

function buildMixedQuestions(units) {
  const questions = [];
  units.forEach((unit) => {
    unit.grammar.multipleChoice.slice(0, 2).forEach((question) => questions.push({ ...question, label: `Unit ${unit.number} Grammar` }));
    const readingQuestion = unit.reading.questions.find((question) => question.type === "choice");
    questions.push({ ...readingQuestion, label: `Unit ${unit.number} Reading` });
    const word = unit.words[12];
    const distractors = [unit.words[3].meaning, unit.words[8].meaning];
    questions.push({ prompt: `What does “${word.word}” mean?`, label: `Unit ${unit.number} Vocabulary`, ...makeOptions(word.meaning, distractors, unit.number) });
  });
  return questions;
}

function ReviewQuiz({ questions, reviewId, activityId, activityName, accent, dark, soft }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const submit = async () => {
    if (Object.keys(answers).length < questions.length) {
      setMessage("Please answer every question before checking.");
      return;
    }
    setMessage("");
    const totalCorrect = questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);
    setCorrect(totalCorrect);
    setSubmitted(true);
    try {
      setStatus("saving");
      await saveActivityProgress({ unitId: reviewId, activityId, activityType: activityId === "review-vocabulary" ? "vocabulary" : "review", activityName, correctAnswers: totalCorrect, totalQuestions: questions.length });
      setStatus("saved");
    } catch (error) {
      console.error("Unable to save review progress:", error);
      setStatus("error");
    }
  };

  const reset = () => { setAnswers({}); setSubmitted(false); setCorrect(0); setStatus("idle"); setMessage(""); };
  return (
    <section className="rounded-[30px] border bg-white p-5 shadow-[0_14px_34px_rgba(92,52,30,0.08)] sm:p-7" style={{ borderColor: accent }}>
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: dark }}>{activityName}</h2><p className="mt-1 text-sm font-medium text-[#786B63]">All answers are selected. No typing is required.</p></div><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: soft, color: dark }}>{questions.length} questions</span></div>
      <div className="mt-6 space-y-4">
        {questions.map((question, index) => (
          <article key={`${question.prompt}-${index}`} className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5">
            {question.label && <p className="mb-2 text-xs font-black uppercase tracking-[0.12em]" style={{ color: dark }}>{question.label}</p>}
            <p className="font-black leading-7 text-[#433A35]"><span style={{ color: dark }}>{index + 1}.</span> {question.prompt}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">{question.options.map((option, optionIndex) => <ChoiceButton key={option} selected={answers[index] === optionIndex} correct={optionIndex === question.answer} submitted={submitted} onClick={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))} accent={accent}><span className="mr-2 font-black" style={{ color: dark }}>{String.fromCharCode(65 + optionIndex)}.</span>{option}</ChoiceButton>)}</div>
          </article>
        ))}
      </div>
      {message && <p className="mt-5 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!submitted && <div className="mt-7 text-center"><button type="button" onClick={submit} className="rounded-2xl px-8 py-4 text-lg font-black text-white shadow-md" style={{ backgroundColor: accent }}>Check Review</button></div>}
      <ResultPanel submitted={submitted} correct={correct} total={questions.length} status={status} accent={accent} soft={soft} dark={dark} onReset={reset} />
    </section>
  );
}

export default function Semester2ReviewPage({ reviewNumber, unitNumbers, onBack }) {
  const units = useMemo(() => unitNumbers.map((number) => SEMESTER2_UNITS[number]), [unitNumbers]);
  const vocabularyQuestions = useMemo(() => buildVocabularyQuestions(units), [units]);
  const mixedQuestions = useMemo(() => buildMixedQuestions(units), [units]);
  const [mode, setMode] = useState("vocabulary");
  const reviewId = `review${reviewNumber}`;
  const accent = reviewNumber === 3 ? "#E97824" : "#5966C9";
  const dark = reviewNumber === 3 ? "#9B3F0F" : "#354294";
  const soft = reviewNumber === 3 ? "#FFF0E5" : "#EEF0FF";
  const title = `Review ${reviewNumber} · Units ${unitNumbers[0]}–${unitNumbers.at(-1)}`;

  return (
    <main className="min-h-screen bg-[#FFF7F0] px-4 py-6 text-[#403731] sm:px-6 lg:px-10">
      <section className="mx-auto max-w-6xl">
        <header className="overflow-hidden rounded-[30px] border-2 bg-white shadow-[0_16px_38px_rgba(92,52,30,0.10)]" style={{ borderColor: accent }}>
          <div className="h-2" style={{ backgroundColor: accent }} />
          <div className="p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><button type="button" onClick={onBack} className="w-fit rounded-2xl border-2 bg-white px-5 py-3 font-black" style={{ borderColor: accent, color: dark }}>← Back to Home</button><span className="w-fit rounded-full px-4 py-2 text-sm font-black" style={{ backgroundColor: soft, color: dark }}>Semester II Review</span></div>
            <div className="mt-6 flex items-start gap-4"><div className="grid h-16 w-16 place-items-center rounded-2xl text-3xl" style={{ backgroundColor: soft }}>🎯</div><div><p className="text-xs font-black uppercase tracking-[0.16em]" style={{ color: dark }}>English 8 · Global Success</p><h1 className="mt-2 text-3xl font-black sm:text-5xl">{title}</h1><p className="mt-3 max-w-3xl font-medium leading-7 text-[#74675F]">Review vocabulary first, then complete a mixed set of grammar and reading questions from the three units.</p></div></div>
          </div>
        </header>

        <nav className="mt-5 grid grid-cols-2 gap-3 rounded-[22px] border border-[#E8DDD5] bg-white p-3">
          <button type="button" onClick={() => setMode("vocabulary")} className="rounded-xl px-4 py-3 font-black" style={mode === "vocabulary" ? { backgroundColor: accent, color: "white" } : { backgroundColor: soft, color: dark }}>📚 Vocabulary · 30 questions</button>
          <button type="button" onClick={() => setMode("mixed")} className="rounded-xl px-4 py-3 font-black" style={mode === "mixed" ? { backgroundColor: accent, color: "white" } : { backgroundColor: soft, color: dark }}>🧠 Mixed Skills · {mixedQuestions.length} questions</button>
        </nav>

        <div className="mt-6">{mode === "vocabulary" ? <ReviewQuiz questions={vocabularyQuestions} reviewId={reviewId} activityId="review-vocabulary" activityName={`${title} Vocabulary`} accent={accent} dark={dark} soft={soft} /> : <ReviewQuiz questions={mixedQuestions} reviewId={reviewId} activityId="review-mixed" activityName={`${title} Mixed Skills`} accent={accent} dark={dark} soft={soft} />}</div>
      </section>
    </main>
  );
}
