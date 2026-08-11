import { useState } from "react";

import NaturalVoiceBar from "../components/NaturalVoiceBar";
import Semester2ActivityFrame, { ChoiceButton, ResultPanel } from "../components/Semester2ActivityFrame";
import useNaturalSpeech from "../hooks/useNaturalSpeech";
import useScoredActivity from "../hooks/useScoredActivity";
import { getSemester2Unit } from "../data/semester2Units";

export default function Semester2ListeningPage({ unitNumber, onBack, onComplete }) {
  const unit = getSemester2Unit(unitNumber);
  const speech = useNaturalSpeech();
  const data = unit.listening;
  const [answers, setAnswers] = useState({});
  const [matches, setMatches] = useState({});
  const [message, setMessage] = useState("");
  const total = data.questions.length + data.matching.items.length;

  const scoring = useScoredActivity({
    onComplete,
    activityId: "listening",
    activityType: "listening",
    totalQuestions: total,
    getCorrectAnswers: () => {
      let correct = 0;
      data.questions.forEach((question, index) => {
        const expected = question.type === "truefalse" ? question.answer : question.answer;
        if (answers[index] === expected) correct += 1;
      });
      data.matching.items.forEach((item, index) => { if (matches[index] === item.answer) correct += 1; });
      return correct;
    },
    onBeforeSubmit: () => {
      if (Object.keys(answers).length < data.questions.length || Object.keys(matches).length < data.matching.items.length) {
        setMessage("Please answer every listening question before checking.");
        return false;
      }
      setMessage("");
      return true;
    },
  });

  const reset = () => { setAnswers({}); setMatches({}); setMessage(""); scoring.resetResult(); speech.stop(); };
  const trackMap = Object.fromEntries(data.tracks.map((track) => [track.id, track]));

  return (
    <Semester2ActivityFrame unit={unit} title="Listening" subtitle="Listen with a natural English voice, then complete multiple-choice, True/False, and matching tasks. All responses are selected; no typing is required." icon="🎧" onBack={() => { speech.stop(); onBack?.(); }}>
      <NaturalVoiceBar speech={speech} />

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        {data.tracks.map((track) => (
          <article key={track.id} className="rounded-[24px] border bg-white p-5 shadow-sm" style={{ borderColor: unit.palette.border }}>
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-xs font-black uppercase tracking-[0.14em]" style={{ color: unit.palette.dark }}>Audio track {track.id.toUpperCase()}</p><h2 className="mt-2 text-xl font-black text-[#403731]">{track.title}</h2></div>
              <span className="text-3xl">🔊</span>
            </div>
            <button type="button" onClick={() => speech.speak(track.text, `track-${track.id}`, 0.82)} className="mt-4 w-full rounded-2xl px-5 py-3.5 font-black text-white shadow-sm" style={{ backgroundColor: unit.palette.accent }}>▶ Play Track</button>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-[30px] border bg-white p-5 shadow-[0_14px_34px_rgba(92,52,30,0.08)] sm:p-7" style={{ borderColor: unit.palette.border }}>
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>Part 1 · Multiple Choice & True/False</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">Replay the related track whenever you need.</p></div><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{data.questions.length} questions</span></div>
        <div className="mt-5 space-y-4">
          {data.questions.map((question, index) => {
            const options = question.type === "truefalse" ? ["True", "False"] : question.options;
            const answerIndex = question.type === "truefalse" ? (question.answer ? 0 : 1) : question.answer;
            const selectedIndex = question.type === "truefalse" ? (answers[index] === undefined ? undefined : answers[index] ? 0 : 1) : answers[index];
            return (
              <article key={`${question.prompt}-${index}`} className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5">
                <div className="flex items-start justify-between gap-3"><p className="font-black leading-7 text-[#433A35]"><span style={{ color: unit.palette.dark }}>{index + 1}.</span> {question.prompt}</p><button type="button" onClick={() => speech.speak(trackMap[question.trackId].text, `question-track-${index}`, 0.82)} className="shrink-0 rounded-xl px-3 py-2 text-sm font-black text-white" style={{ backgroundColor: unit.palette.dark }}>🔊 Replay</button></div>
                <div className={`mt-4 grid gap-2 ${options.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                  {options.map((option, optionIndex) => (
                    <ChoiceButton key={option} selected={selectedIndex === optionIndex} correct={optionIndex === answerIndex} submitted={scoring.submitted} onClick={() => setAnswers((current) => ({ ...current, [index]: question.type === "truefalse" ? optionIndex === 0 : optionIndex }))} accent={unit.palette.accent}>
                      <span className="mr-2 font-black" style={{ color: unit.palette.dark }}>{String.fromCharCode(65 + optionIndex)}.</span>{option}
                    </ChoiceButton>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-6 rounded-[30px] border bg-white p-5 shadow-sm sm:p-7" style={{ borderColor: unit.palette.border }}>
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>Part 2 · Matching</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">Listen to Track {data.matching.trackId.toUpperCase()} and match each speaker.</p></div><button type="button" onClick={() => speech.speak(trackMap[data.matching.trackId].text, "matching-track", 0.82)} className="rounded-xl px-4 py-2.5 font-black text-white" style={{ backgroundColor: unit.palette.accent }}>🔊 Play Matching Track</button></div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {data.matching.items.map((item, index) => {
            const selected = matches[index];
            const correct = selected === item.answer;
            return (
              <article key={item.prompt} className="rounded-[22px] border-2 bg-[#FFFCFA] p-5" style={scoring.submitted ? { borderColor: correct ? "#2E9E61" : "#D75B66", backgroundColor: correct ? "#EAF8F0" : "#FFF0F2" } : { borderColor: unit.palette.border }}>
                <p className="font-black" style={{ color: unit.palette.dark }}>{item.prompt}</p>
                <select value={selected ?? ""} onChange={(event) => setMatches((current) => ({ ...current, [index]: Number(event.target.value) }))} disabled={scoring.submitted} className="mt-3 w-full rounded-xl border border-[#DCCFC7] bg-white px-3 py-3 font-bold text-[#493F39] outline-none">
                  <option value="">Choose an action</option>
                  {data.matching.options.map((option, optionIndex) => <option key={option} value={optionIndex}>{option}</option>)}
                </select>
                {scoring.submitted && !correct && <p className="mt-2 text-sm font-bold text-[#9F3040]">Correct: {data.matching.options[item.answer]}</p>}
              </article>
            );
          })}
        </div>
      </section>

      {message && <p className="mt-6 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-7 text-center"><button type="button" onClick={scoring.submit} className="rounded-2xl px-8 py-4 text-lg font-black text-white shadow-md" style={{ backgroundColor: unit.palette.accent }}>Check Listening</button></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={total} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </Semester2ActivityFrame>
  );
}
