import { useState } from "react";

import Semester2ActivityFrame, { ChoiceButton, ResultPanel } from "../components/Semester2ActivityFrame";
import useScoredActivity from "../hooks/useScoredActivity";
import { getSemester2Unit } from "../data/semester2Units";

function normalise(value) {
  return String(value || "").replace(/\s+([,.?!])/g, "$1").replace(/\s+/g, " ").trim().toLowerCase();
}

function SentenceOrder({ item, index, order, setOrder, submitted, unit }) {
  const used = new Set(order);
  const built = order.map((tokenIndex) => item.words[tokenIndex]);
  const correct = normalise(built.join(" ")) === normalise(item.answer);
  const add = (tokenIndex) => { if (!submitted && !used.has(tokenIndex)) setOrder([...order, tokenIndex]); };
  const remove = (position) => { if (!submitted) setOrder(order.filter((_item, itemPosition) => itemPosition !== position)); };

  return (
    <article className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5">
      <p className="font-black text-[#433A35]"><span style={{ color: unit.palette.dark }}>{index + 1}.</span> Arrange the words.</p>
      <div className="mt-4 min-h-[68px] rounded-2xl border-2 border-dashed bg-white p-3" style={submitted ? { borderColor: correct ? "#2E9E61" : "#D75B66", backgroundColor: correct ? "#EAF8F0" : "#FFF0F2" } : { borderColor: unit.palette.border }}>
        <div className="flex flex-wrap gap-2">
          {built.length === 0 && <span className="py-2 text-sm font-semibold text-[#9B8D84]">Tap words to build the sentence.</span>}
          {built.map((token, position) => <button key={`${token}-${position}`} type="button" onClick={() => remove(position)} disabled={submitted} className="rounded-xl px-3 py-2 font-black text-white" style={{ backgroundColor: unit.palette.accent }}>{token}</button>)}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {item.words.map((token, tokenIndex) => <button key={`${token}-${tokenIndex}`} type="button" onClick={() => add(tokenIndex)} disabled={submitted || used.has(tokenIndex)} className="rounded-xl border-2 bg-white px-3 py-2 font-black disabled:opacity-30" style={{ borderColor: unit.palette.border, color: unit.palette.dark }}>{token}</button>)}
      </div>
      {submitted && !correct && <p className="mt-3 text-sm font-bold text-[#9F3040]">Correct: {item.answer}</p>}
    </article>
  );
}

export default function Semester2WritingPage({ unitNumber, onBack, onComplete }) {
  const unit = getSemester2Unit(unitNumber);
  const data = unit.writing;
  const [orders, setOrders] = useState({});
  const [choices, setChoices] = useState({});
  const [blanks, setBlanks] = useState({});
  const [message, setMessage] = useState("");
  const total = data.orders.length + data.choices.length + data.paragraph.blanks.length;

  const scoring = useScoredActivity({
    onComplete,
    activityId: "writing",
    activityType: "writing",
    totalQuestions: total,
    getCorrectAnswers: () => {
      let correct = 0;
      data.orders.forEach((item, index) => {
        const built = (orders[index] || []).map((tokenIndex) => item.words[tokenIndex]).join(" ");
        if (normalise(built) === normalise(item.answer)) correct += 1;
      });
      data.choices.forEach((item, index) => { if (choices[index] === item.answer) correct += 1; });
      data.paragraph.blanks.forEach((item, index) => { if (blanks[index] === item.answer) correct += 1; });
      return correct;
    },
    onBeforeSubmit: () => {
      const allOrders = data.orders.every((_item, index) => (orders[index] || []).length > 0);
      if (!allOrders || Object.keys(choices).length < data.choices.length || Object.keys(blanks).length < data.paragraph.blanks.length) {
        setMessage("Please complete every guided writing task before checking.");
        return false;
      }
      setMessage("");
      return true;
    },
  });

  const reset = () => { setOrders({}); setChoices({}); setBlanks({}); setMessage(""); scoring.resetResult(); };
  const paragraphParts = data.paragraph.text.split("___");

  return (
    <Semester2ActivityFrame unit={unit} title="Guided Writing" subtitle="Build sentences, choose suitable ideas, and complete a short paragraph using provided options. You never need to type a long paragraph." icon="📝" onBack={onBack}>
      <div className="space-y-6">
        <section className="rounded-[30px] border bg-white p-5 shadow-sm sm:p-7" style={{ borderColor: unit.palette.border }}>
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>1. Arrange Sentences</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">Tap the words in the correct order.</p></div><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{data.orders.length} sentences</span></div>
          <div className="mt-5 space-y-4">{data.orders.map((item, index) => <SentenceOrder key={item.answer} item={item} index={index} order={orders[index] || []} setOrder={(value) => setOrders((current) => ({ ...current, [index]: value }))} submitted={scoring.submitted} unit={unit} />)}</div>
        </section>

        <section className="rounded-[30px] border bg-white p-5 shadow-sm sm:p-7" style={{ borderColor: unit.palette.border }}>
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>2. Choose the Suitable Sentence</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">Select topic, supporting, or concluding sentences.</p></div><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{data.choices.length} questions</span></div>
          <div className="mt-5 space-y-4">
            {data.choices.map((item, index) => <article key={item.prompt} className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5"><p className="font-black leading-7 text-[#433A35]"><span style={{ color: unit.palette.dark }}>{data.orders.length + index + 1}.</span> {item.prompt}</p><div className="mt-4 space-y-2">{item.options.map((option, optionIndex) => <ChoiceButton key={option} selected={choices[index] === optionIndex} correct={optionIndex === item.answer} submitted={scoring.submitted} onClick={() => setChoices((current) => ({ ...current, [index]: optionIndex }))} accent={unit.palette.accent}><span className="mr-2 font-black" style={{ color: unit.palette.dark }}>{String.fromCharCode(65 + optionIndex)}.</span>{option}</ChoiceButton>)}</div></article>)}
          </div>
        </section>

        <section className="rounded-[30px] border bg-white p-5 shadow-sm sm:p-7" style={{ borderColor: unit.palette.border }}>
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>3. Complete the Paragraph</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">Choose a word or phrase for each blank.</p></div><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{data.paragraph.blanks.length} blanks</span></div>
          <div className="mt-5 rounded-[24px] border border-[#E8DDD5] bg-[#FFFCFA] p-6 text-[17px] font-semibold leading-[3.2rem] text-[#493F39]">
            {paragraphParts.map((part, index) => (
              <span key={`${part}-${index}`}>
                {part}
                {index < data.paragraph.blanks.length && (
                  <select value={blanks[index] ?? ""} onChange={(event) => setBlanks((current) => ({ ...current, [index]: Number(event.target.value) }))} disabled={scoring.submitted} className="mx-2 rounded-xl border-2 bg-white px-3 py-2 font-black outline-none" style={scoring.submitted ? { borderColor: blanks[index] === data.paragraph.blanks[index].answer ? "#2E9E61" : "#D75B66", color: blanks[index] === data.paragraph.blanks[index].answer ? "#176A3D" : "#9F3040" } : { borderColor: unit.palette.border, color: unit.palette.dark }}>
                    <option value="">Choose</option>
                    {data.paragraph.blanks[index].options.map((option, optionIndex) => <option key={option} value={optionIndex}>{option}</option>)}
                  </select>
                )}
              </span>
            ))}
          </div>
          {scoring.submitted && <div className="mt-4 rounded-xl p-4" style={{ backgroundColor: unit.palette.soft }}><p className="font-black" style={{ color: unit.palette.dark }}>Completed paragraph</p><p className="mt-2 font-medium leading-7 text-[#554A43]">{paragraphParts.map((part, index) => `${part}${index < data.paragraph.blanks.length ? data.paragraph.blanks[index].options[data.paragraph.blanks[index].answer] : ""}`).join("")}</p></div>}
        </section>
      </div>

      {message && <p className="mt-6 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-7 text-center"><button type="button" onClick={scoring.submit} className="rounded-2xl px-8 py-4 text-lg font-black text-white shadow-md" style={{ backgroundColor: unit.palette.accent }}>Check Guided Writing</button></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={total} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </Semester2ActivityFrame>
  );
}
