import { useState } from "react";

import Semester2ActivityFrame, { ChoiceButton, ResultPanel } from "../components/Semester2ActivityFrame";
import useScoredActivity from "../hooks/useScoredActivity";
import { getSemester2Unit } from "../data/semester2Units";

function normaliseSentence(value) {
  return String(value || "")
    .replace(/\s+([,.?!])/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function OrderQuestion({ item, index, answer, setAnswer, submitted, unit }) {
  const used = new Set(answer || []);
  const built = (answer || []).map((tokenIndex) => item.words[tokenIndex]);
  const sentence = normaliseSentence(built.join(" "));
  const correct = sentence === normaliseSentence(item.answer);

  const addToken = (tokenIndex) => {
    if (submitted || used.has(tokenIndex)) return;
    setAnswer([...(answer || []), tokenIndex]);
  };

  const removeToken = (position) => {
    if (submitted) return;
    setAnswer((answer || []).filter((_token, tokenPosition) => tokenPosition !== position));
  };

  return (
    <article className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5">
      <p className="font-black text-[#433A35]"><span style={{ color: unit.palette.dark }}>{index + 1}.</span> Arrange the words to make a correct sentence.</p>
      <div
        className="mt-4 min-h-[68px] rounded-2xl border-2 border-dashed bg-white p-3"
        style={submitted ? { borderColor: correct ? "#2E9E61" : "#D75B66", backgroundColor: correct ? "#EAF8F0" : "#FFF0F2" } : { borderColor: unit.palette.border }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => addToken(Number(event.dataTransfer.getData("text/plain")))}
      >
        <div className="flex flex-wrap gap-2">
          {built.length === 0 && <span className="py-2 text-sm font-semibold text-[#9B8D84]">Drop or tap words here.</span>}
          {built.map((token, position) => (
            <button key={`${token}-${position}`} type="button" onClick={() => removeToken(position)} disabled={submitted} className="rounded-xl px-3 py-2 font-black text-white" style={{ backgroundColor: unit.palette.accent }}>{token}</button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {item.words.map((token, tokenIndex) => (
          <button key={`${token}-${tokenIndex}`} type="button" draggable={!submitted && !used.has(tokenIndex)} onDragStart={(event) => event.dataTransfer.setData("text/plain", String(tokenIndex))} onClick={() => addToken(tokenIndex)} disabled={submitted || used.has(tokenIndex)} className="rounded-xl border-2 bg-white px-3 py-2 font-black disabled:opacity-30" style={{ borderColor: unit.palette.border, color: unit.palette.dark }}>{token}</button>
        ))}
      </div>
      {submitted && !correct && <p className="mt-3 text-sm font-bold text-[#9F3040]">Correct sentence: {item.answer}</p>}
    </article>
  );
}

function ChoiceSection({ title, description, questions, prefix, answers, setAnswers, submitted, unit, startNumber }) {
  return (
    <section className="rounded-[28px] border bg-white p-5 shadow-sm sm:p-6" style={{ borderColor: unit.palette.border }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>{title}</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">{description}</p></div>
        <span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{questions.length} questions</span>
      </div>
      <div className="mt-5 space-y-4">
        {questions.map((question, index) => {
          const key = `${prefix}-${index}`;
          return (
            <article key={key} className="rounded-[22px] border border-[#E8DDD5] bg-[#FFFCFA] p-5">
              <p className="font-black leading-7 text-[#433A35]"><span style={{ color: unit.palette.dark }}>{startNumber + index}.</span> {question.prompt}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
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

export default function Semester2GrammarPage({ unitNumber, onBack, onComplete }) {
  const unit = getSemester2Unit(unitNumber);
  const grammar = unit.grammar;
  const [answers, setAnswers] = useState({});
  const [orders, setOrders] = useState({});
  const [message, setMessage] = useState("");
  const total = grammar.multipleChoice.length + grammar.order.length + grammar.correction.length + grammar.structure.length;

  const scoring = useScoredActivity({
    onComplete,
    activityId: "grammar",
    activityType: "grammar",
    totalQuestions: total,
    getCorrectAnswers: () => {
      let correct = 0;
      grammar.multipleChoice.forEach((question, index) => { if (answers[`mc-${index}`] === question.answer) correct += 1; });
      grammar.order.forEach((question, index) => {
        const built = (orders[index] || []).map((tokenIndex) => question.words[tokenIndex]).join(" ");
        if (normaliseSentence(built) === normaliseSentence(question.answer)) correct += 1;
      });
      grammar.correction.forEach((question, index) => { if (answers[`correction-${index}`] === question.answer) correct += 1; });
      grammar.structure.forEach((question, index) => { if (answers[`structure-${index}`] === question.answer) correct += 1; });
      return correct;
    },
    onBeforeSubmit: () => {
      const choiceCount = Object.keys(answers).length;
      const orderCount = Object.values(orders).filter((value) => Array.isArray(value) && value.length > 0).length;
      if (choiceCount < total - grammar.order.length || orderCount < grammar.order.length) {
        setMessage("Please complete every grammar task before checking.");
        return false;
      }
      setMessage("");
      return true;
    },
  });

  const reset = () => { setAnswers({}); setOrders({}); setMessage(""); scoring.resetResult(); };
  let number = 1;
  const mcStart = number; number += grammar.multipleChoice.length;
  const orderStart = number; number += grammar.order.length;
  const correctionStart = number; number += grammar.correction.length;
  const structureStart = number;

  return (
    <Semester2ActivityFrame unit={unit} title="Grammar Lab" subtitle={`Practise ${grammar.point} through multiple choice, drag-and-drop sentence building, sentence correction, and structure recognition.`} icon="✍️" onBack={onBack}>
      <div className="space-y-6">
        <ChoiceSection title="1. Multiple Choice" description="Choose the form that completes each sentence." questions={grammar.multipleChoice} prefix="mc" answers={answers} setAnswers={setAnswers} submitted={scoring.submitted} unit={unit} startNumber={mcStart} />

        <section className="rounded-[28px] border bg-white p-5 shadow-sm sm:p-6" style={{ borderColor: unit.palette.border }}>
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>2. Drag & Drop</h2><p className="mt-1 text-sm font-medium text-[#7A6D65]">Build complete sentences without typing.</p></div><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{grammar.order.length} questions</span></div>
          <div className="mt-5 space-y-4">{grammar.order.map((item, index) => <OrderQuestion key={item.answer} item={item} index={orderStart + index - 1} answer={orders[index]} setAnswer={(value) => setOrders((current) => ({ ...current, [index]: typeof value === "function" ? value(current[index]) : value }))} submitted={scoring.submitted} unit={unit} />)}</div>
        </section>

        <ChoiceSection title="3. Sentence Correction" description="Select the sentence that is grammatically correct." questions={grammar.correction} prefix="correction" answers={answers} setAnswers={setAnswers} submitted={scoring.submitted} unit={unit} startNumber={correctionStart} />
        <ChoiceSection title="4. Choose the Correct Structure" description="Recognise the grammar rule and sentence pattern." questions={grammar.structure} prefix="structure" answers={answers} setAnswers={setAnswers} submitted={scoring.submitted} unit={unit} startNumber={structureStart} />
      </div>

      {message && <p className="mt-6 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-7 text-center"><button type="button" onClick={scoring.submit} className="rounded-2xl px-8 py-4 text-lg font-black text-white shadow-md" style={{ backgroundColor: unit.palette.accent }}>Check Grammar</button></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={total} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </Semester2ActivityFrame>
  );
}
