import { useMemo, useState } from "react";

import Semester2ActivityFrame, { ChoiceButton, ResultPanel } from "../components/Semester2ActivityFrame";
import useScoredActivity from "../hooks/useScoredActivity";
import { getSemester2Unit } from "../data/semester2Units";

function DialogueArrange({ lines, order, setOrder, submitted, unit }) {
  const shuffled = useMemo(() => {
    const indexes = lines.map((_line, index) => index);
    return indexes.length > 2 ? [...indexes.slice(2), ...indexes.slice(0, 2)] : [...indexes].reverse();
  }, [lines]);
  const used = new Set(order);
  const isCorrect = order.length === lines.length && order.every((lineIndex, position) => lineIndex === position);

  const add = (lineIndex) => {
    if (submitted || used.has(lineIndex)) return;
    setOrder([...order, lineIndex]);
  };

  const remove = (position) => {
    if (submitted) return;
    setOrder(order.filter((_item, itemPosition) => itemPosition !== position));
  };

  return (
    <section className="rounded-[30px] border bg-white p-5 shadow-sm sm:p-7" style={{ borderColor: unit.palette.border }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>3. Arrange the Dialogue</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">Tap the lines in the correct order. Tap a chosen line to remove it.</p></div>
        <span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>1 dialogue</span>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-[22px] p-4" style={{ backgroundColor: unit.palette.soft }}>
          <p className="text-xs font-black uppercase tracking-[0.14em]" style={{ color: unit.palette.dark }}>Available lines</p>
          <div className="mt-3 space-y-2">
            {shuffled.map((lineIndex) => (
              <button key={lineIndex} type="button" onClick={() => add(lineIndex)} disabled={submitted || used.has(lineIndex)} className="w-full rounded-xl border-2 bg-white px-4 py-3 text-left font-bold disabled:opacity-30" style={{ borderColor: unit.palette.border, color: unit.palette.dark }}>{lines[lineIndex]}</button>
            ))}
          </div>
        </div>
        <div className="rounded-[22px] border-2 border-dashed bg-[#FFFCFA] p-4" style={submitted ? { borderColor: isCorrect ? "#2E9E61" : "#D75B66", backgroundColor: isCorrect ? "#EAF8F0" : "#FFF0F2" } : { borderColor: unit.palette.border }}>
          <p className="text-xs font-black uppercase tracking-[0.14em]" style={{ color: unit.palette.dark }}>Your dialogue</p>
          <div className="mt-3 space-y-2">
            {order.length === 0 && <p className="py-8 text-center font-semibold text-[#9B8D84]">Choose the first line.</p>}
            {order.map((lineIndex, position) => (
              <button key={`${lineIndex}-${position}`} type="button" onClick={() => remove(position)} disabled={submitted} className="flex w-full items-start gap-3 rounded-xl bg-white px-4 py-3 text-left font-bold shadow-sm"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-white" style={{ backgroundColor: unit.palette.accent }}>{position + 1}</span><span>{lines[lineIndex]}</span></button>
            ))}
          </div>
          {submitted && !isCorrect && <div className="mt-4 rounded-xl bg-white p-4"><p className="text-sm font-black text-[#9F3040]">Correct order:</p>{lines.map((line, index) => <p key={line} className="mt-2 text-sm font-bold text-[#50443E]">{index + 1}. {line}</p>)}</div>}
        </div>
      </div>
    </section>
  );
}

function ChoiceGroup({ title, description, questions, prefix, answers, setAnswers, submitted, unit, startNumber }) {
  return (
    <section className="rounded-[30px] border bg-white p-5 shadow-sm sm:p-7" style={{ borderColor: unit.palette.border }}>
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>{title}</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">{description}</p></div><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{questions.length} cards</span></div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {questions.map((question, index) => {
          const key = `${prefix}-${index}`;
          return (
            <article key={key} className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5">
              <p className="text-xs font-black uppercase tracking-[0.14em]" style={{ color: unit.palette.dark }}>{prefix === "situation" ? `Situation ${startNumber + index}` : `Response ${startNumber + index}`}</p>
              <p className="mt-2 font-black leading-7 text-[#433A35]">{question.situation || question.prompt}</p>
              <div className="mt-4 space-y-2">
                {question.options.map((option, optionIndex) => (
                  <ChoiceButton key={option} selected={answers[key] === optionIndex} correct={optionIndex === question.answer} submitted={submitted} onClick={() => setAnswers((current) => ({ ...current, [key]: optionIndex }))} accent={unit.palette.accent}>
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
}

export default function Semester2SpeakingPage({ unitNumber, onBack, onComplete }) {
  const unit = getSemester2Unit(unitNumber);
  const data = unit.speaking;
  const [answers, setAnswers] = useState({});
  const [dialogueOrder, setDialogueOrder] = useState([]);
  const [message, setMessage] = useState("");
  const total = data.situations.length + data.responses.length + 1;

  const scoring = useScoredActivity({
    onComplete,
    activityId: "speaking",
    activityType: "speaking",
    totalQuestions: total,
    getCorrectAnswers: () => {
      let correct = 0;
      data.situations.forEach((question, index) => { if (answers[`situation-${index}`] === question.answer) correct += 1; });
      data.responses.forEach((question, index) => { if (answers[`response-${index}`] === question.answer) correct += 1; });
      if (dialogueOrder.length === data.dialogue.length && dialogueOrder.every((lineIndex, position) => lineIndex === position)) correct += 1;
      return correct;
    },
    onBeforeSubmit: () => {
      if (Object.keys(answers).length < data.situations.length + data.responses.length || dialogueOrder.length < data.dialogue.length) {
        setMessage("Please complete all situation cards, responses, and the dialogue.");
        return false;
      }
      setMessage("");
      return true;
    },
  });

  const reset = () => { setAnswers({}); setDialogueOrder([]); setMessage(""); scoring.resetResult(); };

  return (
    <Semester2ActivityFrame unit={unit} title="Speaking" subtitle="Practise useful communication through situation cards, suitable responses, and dialogue arrangement. All tasks use guided choices rather than free speaking input." icon="🗣️" onBack={onBack}>
      <div className="space-y-6">
        <ChoiceGroup title="1. Situation Cards" description="Choose what you would say in each real-life situation." questions={data.situations} prefix="situation" answers={answers} setAnswers={setAnswers} submitted={scoring.submitted} unit={unit} startNumber={1} />
        <ChoiceGroup title="2. Choose the Best Response" description="Select the reply that fits the question or statement." questions={data.responses} prefix="response" answers={answers} setAnswers={setAnswers} submitted={scoring.submitted} unit={unit} startNumber={1} />
        <DialogueArrange lines={data.dialogue} order={dialogueOrder} setOrder={setDialogueOrder} submitted={scoring.submitted} unit={unit} />
      </div>

      {message && <p className="mt-6 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-7 text-center"><button type="button" onClick={scoring.submit} className="rounded-2xl px-8 py-4 text-lg font-black text-white shadow-md" style={{ backgroundColor: unit.palette.accent }}>Check Speaking</button></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={total} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </Semester2ActivityFrame>
  );
}
