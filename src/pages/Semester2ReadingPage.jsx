import { useState } from "react";

import NaturalVoiceBar from "../components/NaturalVoiceBar";
import Semester2ActivityFrame, { ChoiceButton, ResultPanel } from "../components/Semester2ActivityFrame";
import useNaturalSpeech from "../hooks/useNaturalSpeech";
import useScoredActivity from "../hooks/useScoredActivity";
import { getSemester2Unit } from "../data/semester2Units";

const sectionLabels = {
  choice: "Part 1 · Multiple Choice",
  truefalse: "Part 2 · True / False",
  vocabulary: "Part 3 · Vocabulary in Reading",
};

export default function Semester2ReadingPage({ unitNumber, onBack, onComplete }) {
  const unit = getSemester2Unit(unitNumber);
  const speech = useNaturalSpeech();
  const data = unit.reading;
  const [answers, setAnswers] = useState({});
  const [message, setMessage] = useState("");
  const total = data.questions.length;

  const scoring = useScoredActivity({
    onComplete,
    activityId: "reading",
    activityType: "reading",
    totalQuestions: total,
    getCorrectAnswers: () => data.questions.reduce((sum, question, index) => {
      const expected = question.type === "truefalse" ? question.answer : question.answer;
      return sum + (answers[index] === expected ? 1 : 0);
    }, 0),
    onBeforeSubmit: () => {
      if (Object.keys(answers).length < total) {
        setMessage("Please answer all 10 questions before checking.");
        return false;
      }
      setMessage("");
      return true;
    },
  });

  const reset = () => { setAnswers({}); setMessage(""); scoring.resetResult(); speech.stop(); };
  const groups = ["choice", "truefalse", "vocabulary"];

  return (
    <Semester2ActivityFrame unit={unit} title="Reading" subtitle="Read one focused passage and answer exactly 10 questions in three guided formats. No written answers or keyword typing are required." icon="📖" onBack={() => { speech.stop(); onBack?.(); }}>
      <NaturalVoiceBar speech={speech} onPlayAll={() => speech.speak(data.passage, "reading-passage", 0.84)} playAllLabel="Read Passage" />

      <article className="mt-6 rounded-[30px] border bg-white p-6 shadow-[0_14px_34px_rgba(92,52,30,0.08)] sm:p-8" style={{ borderColor: unit.palette.border }}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="text-xs font-black uppercase tracking-[0.16em]" style={{ color: unit.palette.dark }}>Reading passage</p><h2 className="mt-2 text-2xl font-black text-[#403731] sm:text-3xl">{data.title}</h2></div>
          <button type="button" onClick={() => speech.speak(data.passage, "reading-passage-inline", 0.84)} className="rounded-xl px-4 py-2.5 font-black text-white" style={{ backgroundColor: unit.palette.accent }}>🔊 Listen</button>
        </div>
        <p className="mt-6 whitespace-pre-line text-[17px] font-medium leading-8 text-[#514640]">{data.passage}</p>
      </article>

      <div className="mt-6 space-y-6">
        {groups.map((type) => {
          const indexedQuestions = data.questions.map((question, index) => ({ question, index })).filter(({ question }) => question.type === type);
          return (
            <section key={type} className="rounded-[30px] border bg-white p-5 shadow-sm sm:p-7" style={{ borderColor: unit.palette.border }}>
              <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>{sectionLabels[type]}</h2><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{indexedQuestions.length} questions</span></div>
              <div className="mt-5 space-y-4">
                {indexedQuestions.map(({ question, index }) => {
                  const options = type === "truefalse" ? ["True", "False"] : question.options;
                  const answerIndex = type === "truefalse" ? (question.answer ? 0 : 1) : question.answer;
                  const selectedIndex = type === "truefalse" ? (answers[index] === undefined ? undefined : answers[index] ? 0 : 1) : answers[index];
                  return (
                    <article key={`${type}-${index}`} className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5">
                      <p className="font-black leading-7 text-[#433A35]"><span style={{ color: unit.palette.dark }}>{index + 1}.</span> {question.prompt}</p>
                      <div className={`mt-4 grid gap-2 ${options.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                        {options.map((option, optionIndex) => (
                          <ChoiceButton key={option} selected={selectedIndex === optionIndex} correct={optionIndex === answerIndex} submitted={scoring.submitted} onClick={() => setAnswers((current) => ({ ...current, [index]: type === "truefalse" ? optionIndex === 0 : optionIndex }))} accent={unit.palette.accent}>
                            <span className="mr-2 font-black" style={{ color: unit.palette.dark }}>{String.fromCharCode(65 + optionIndex)}.</span>{option}
                          </ChoiceButton>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {message && <p className="mt-6 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-7 text-center"><button type="button" onClick={scoring.submit} className="rounded-2xl px-8 py-4 text-lg font-black text-white shadow-md" style={{ backgroundColor: unit.palette.accent }}>Check Reading</button></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={total} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </Semester2ActivityFrame>
  );
}
