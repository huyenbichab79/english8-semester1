import { useEffect, useMemo, useRef, useState } from "react";

import NaturalVoiceBar from "../components/NaturalVoiceBar";
import Semester2ActivityFrame, { ChoiceButton, ResultPanel } from "../components/Semester2ActivityFrame";
import useNaturalSpeech from "../hooks/useNaturalSpeech";
import useScoredActivity from "../hooks/useScoredActivity";
import { getSemester2Unit } from "../data/semester2Units";

const MODES = [
  { id: "learn", label: "Learn Words", icon: "📚" },
  { id: "picture", label: "Word–Picture", icon: "🖼️" },
  { id: "meaning", label: "Word–Meaning", icon: "🧩" },
  { id: "listening", label: "Listen & Choose", icon: "🎧" },
  { id: "context", label: "Correct Word", icon: "📝" },
  { id: "classification", label: "Classification", icon: "🗂️" },
  { id: "odd", label: "Odd One Out", icon: "🔍" },
  { id: "challenge", label: "Word Challenge", icon: "🏆" },
];

function makeOptions(correct, distractors, index) {
  const clean = [correct, ...distractors.filter((item) => item !== correct)].slice(0, 3);
  const shift = index % clean.length;
  const options = [...clean.slice(shift), ...clean.slice(0, shift)];
  return { options, answer: options.indexOf(correct) };
}

function createMeaningQuestions(words, limit = 10) {
  return words.slice(0, limit).map((word, index) => {
    const distractors = [words[(index + 5) % words.length].meaning, words[(index + 9) % words.length].meaning];
    return { prompt: word.word, ...makeOptions(word.meaning, distractors, index) };
  });
}

function createListeningQuestions(words, limit = 10) {
  return words.slice(0, limit).map((word, index) => {
    const distractors = [words[(index + 4) % words.length].meaning, words[(index + 7) % words.length].meaning];
    return { prompt: "Listen and choose the correct meaning.", audioWord: word.word, ...makeOptions(word.meaning, distractors, index + 1) };
  });
}

function createContextQuestions(words, limit = 10) {
  return words.slice(0, limit).map((word, index) => {
    const blank = word.example.replace(new RegExp(word.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "______");
    const distractors = [words[(index + 3) % words.length].word, words[(index + 8) % words.length].word];
    return { prompt: blank === word.example ? `${word.example} Choose the key word.` : blank, ...makeOptions(word.word, distractors, index + 2) };
  });
}

function createOddQuestions(unit) {
  return unit.categories.flatMap((category, categoryIndex) => {
    const same = unit.words.filter((word) => word.category === category);
    const other = unit.words.filter((word) => word.category !== category);
    return [0, 1].map((offset) => {
      const group = [same[offset % same.length], same[(offset + 1) % same.length], same[(offset + 2) % same.length]];
      const odd = other[(categoryIndex * 2 + offset) % other.length];
      const raw = [...group.map((word) => word.word), odd.word];
      const shift = (categoryIndex + offset) % raw.length;
      const options = [...raw.slice(shift), ...raw.slice(0, shift)];
      return { prompt: `Which word does NOT belong to “${category}”?`, options, answer: options.indexOf(odd.word) };
    });
  });
}

function ScoreButton({ onClick, children, accent, disabled = false }) {
  return <button type="button" onClick={onClick} disabled={disabled} className="rounded-2xl border-2 border-white/40 px-8 py-4 text-[18px] font-black text-white shadow-[0_10px_22px_rgba(68,36,20,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(68,36,20,0.25)] disabled:cursor-not-allowed disabled:opacity-50" style={{ backgroundColor: accent }}>{children}</button>;
}

function LearnWords({ unit, speech, onComplete }) {
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("idle");
  const [viewedCount, setViewedCount] = useState(1);
  const viewedWordsRef = useRef(new Set([0]));
  const autoSaveTriggeredRef = useRef(false);
  const word = unit.words[index];

  useEffect(() => {
    const viewedWords = viewedWordsRef.current;
    if (!viewedWords.has(index)) {
      viewedWords.add(index);
      setViewedCount(viewedWords.size);
    }

    if (viewedWords.size !== unit.words.length || autoSaveTriggeredRef.current || !onComplete) return;

    autoSaveTriggeredRef.current = true;
    setStatus("saving");
    onComplete({
      activityId: "vocabulary-learn",
      activityType: "vocabulary",
      correctAnswers: unit.words.length,
      totalQuestions: unit.words.length,
    })
      .then(() => setStatus("saved"))
      .catch((error) => {
        console.error("Unable to save Learn Words:", error);
        setStatus("error");
      });
  }, [index, onComplete, unit.words.length]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
      <article className="rounded-[30px] border bg-white p-6 shadow-[0_14px_34px_rgba(92,52,30,0.09)] sm:p-8" style={{ borderColor: unit.palette.border }}>
        <div className="flex items-start justify-between gap-4">
          <span className="rounded-full px-4 py-2 text-sm font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>Word {index + 1}/{unit.words.length}</span>
          <span className="text-6xl" aria-hidden="true">{word.icon}</span>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-4xl font-black tracking-[-0.03em] sm:text-5xl" style={{ color: unit.palette.dark }}>{word.word}</h2>
          <p className="mt-3 text-lg font-semibold text-[#806F65]">{word.phonetic}</p>
          <p className="mt-2 text-xs font-black uppercase tracking-[0.14em] text-[#96857B]">{word.type}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => speech.speak(word.word, `word-${index}`, 0.76)} className="rounded-xl px-5 py-3 font-black text-white shadow-sm" style={{ backgroundColor: unit.palette.dark }}>🔊 Word Audio</button>
            <button type="button" onClick={() => speech.speak(word.example, `example-${index}`, 0.82)} className="rounded-xl px-5 py-3 font-black text-white shadow-sm" style={{ backgroundColor: unit.palette.accent }}>🔊 Example Audio</button>
          </div>
        </div>
        <div className="mt-7 rounded-2xl p-5" style={{ backgroundColor: unit.palette.soft }}>
          <p className="text-xs font-black uppercase tracking-[0.15em]" style={{ color: unit.palette.dark }}>Vietnamese meaning</p>
          <p className="mt-2 text-xl font-black text-[#403832]">{word.meaning}</p>
        </div>
        <div className="mt-4 rounded-2xl border border-[#E8DED7] bg-[#FFFCFA] p-5">
          <p className="font-black leading-7 text-[#453C36]">{word.example}</p>
          <p className="mt-2 font-medium leading-6 text-[#83756C]">{word.translation}</p>
          <p className="mt-3 text-xs font-black uppercase tracking-[0.12em] text-[#9B8A80]">Group: {word.category}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => setIndex((value) => (value === 0 ? unit.words.length - 1 : value - 1))} className="rounded-xl border border-[#D8CBC2] bg-white px-4 py-3 font-black text-[#675B54]">← Previous</button>
          <button type="button" onClick={() => setIndex((value) => (value === unit.words.length - 1 ? 0 : value + 1))} className="rounded-xl px-4 py-3 font-black text-white" style={{ backgroundColor: unit.palette.accent }}>Next →</button>
        </div>
      </article>

      <aside className="space-y-5">
        <article className="rounded-[28px] border border-[#E8DED7] bg-white p-6 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.15em]" style={{ color: unit.palette.dark }}>Vocabulary groups</p>
          <div className="mt-4 space-y-3">
            {unit.categories.map((category) => {
              const items = unit.words.filter((item) => item.category === category);
              return <div key={category} className="rounded-2xl border border-[#EAE1DA] bg-[#FFFCFA] p-4"><div className="flex items-center justify-between gap-3"><p className="font-black text-[#493F39]">{category}</p><span className="rounded-full px-3 py-1 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{items.length} words</span></div><p className="mt-2 text-sm font-semibold leading-6 text-[#7B6E66]">{items.map((item) => item.word).join(" · ")}</p></div>;
            })}
          </div>
        </article>
        <article className="rounded-[28px] border bg-white p-6 shadow-sm" style={{ borderColor: unit.palette.border }}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-black text-[#4A403A]">Learn Words progress</p>
              <p className="mt-1 text-sm font-medium text-[#7B6E66]">Xem đủ các thẻ từ, hệ thống sẽ tự động ghi nhận hoàn thành.</p>
            </div>
            <span className="rounded-full px-3 py-1 text-sm font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{viewedCount}/{unit.words.length}</span>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#F0E7E1]">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${Math.round((viewedCount / unit.words.length) * 100)}%`, backgroundColor: unit.palette.accent }} />
          </div>
          {status === "idle" && <p className="mt-3 text-sm font-bold text-[#7B6E66]">☁️ Progress saves automatically.</p>}
          {status === "saving" && <p className="mt-3 text-sm font-bold text-[#7B6E66]">⏳ Đang tự động lưu tiến độ...</p>}
          {status === "saved" && <p className="mt-3 text-sm font-bold text-emerald-700">✓ Đã tự động lưu hoàn thành.</p>}
          {status === "error" && <p className="mt-3 text-sm font-bold text-rose-700">Không thể lưu tiến độ. Hãy kiểm tra kết nối hoặc quyền Firebase.</p>}
        </article>
      </aside>
    </div>
  );
}

function ChoiceQuiz({ unit, questions, activityId, title, speech, onComplete }) {
  const [answers, setAnswers] = useState({});
  const [message, setMessage] = useState("");
  const total = questions.length;
  const scoring = useScoredActivity({
    onComplete,
    activityId,
    activityType: "vocabulary",
    totalQuestions: total,
    getCorrectAnswers: () => questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0),
    onBeforeSubmit: () => {
      if (Object.keys(answers).length < total) {
        setMessage("Please answer every question before checking.");
        return false;
      }
      setMessage("");
      return true;
    },
  });

  const reset = () => { setAnswers({}); setMessage(""); scoring.resetResult(); };
  return (
    <section className="rounded-[30px] border bg-white p-5 shadow-[0_14px_34px_rgba(92,52,30,0.08)] sm:p-7" style={{ borderColor: unit.palette.border }}>
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>{title}</h2><span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>{total} questions</span></div>
      <div className="mt-6 space-y-5">
        {questions.map((question, index) => (
          <article key={`${activityId}-${index}`} className="rounded-[22px] border border-[#E9DED7] bg-[#FFFCFA] p-5">
            <div className="flex items-start justify-between gap-3"><p className="font-black leading-7 text-[#433A35]"><span style={{ color: unit.palette.dark }}>{index + 1}.</span> {question.prompt}</p>{question.audioWord && <button type="button" onClick={() => speech.speak(question.audioWord, `${activityId}-${index}`, 0.74)} className="shrink-0 rounded-xl px-3 py-2 text-sm font-black text-white" style={{ backgroundColor: unit.palette.accent }}>🔊 Play</button>}</div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {question.options.map((option, optionIndex) => <ChoiceButton key={option} selected={answers[index] === optionIndex} correct={optionIndex === question.answer} submitted={scoring.submitted} onClick={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))} accent={unit.palette.accent}><span className="mr-2 font-black" style={{ color: unit.palette.dark }}>{String.fromCharCode(65 + optionIndex)}.</span>{option}</ChoiceButton>)}
            </div>
          </article>
        ))}
      </div>
      {message && <p className="mt-5 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-6 text-center"><ScoreButton onClick={scoring.submit} accent={unit.palette.accent}>Check Answers</ScoreButton></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={total} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </section>
  );
}

function MatchPairs({ unit, type, onComplete }) {
  const pairs = unit.words.slice(type === "picture" ? 0 : 6, type === "picture" ? 6 : 12);
  const [assignments, setAssignments] = useState({});
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const total = pairs.length;
  const activityId = type === "picture" ? "vocabulary-picture" : "vocabulary-meaning";
  const scoring = useScoredActivity({
    onComplete, activityId, activityType: "vocabulary", totalQuestions: total,
    getCorrectAnswers: () => pairs.reduce((sum, _item, index) => sum + (assignments[index] === index ? 1 : 0), 0),
    onBeforeSubmit: () => {
      if (Object.keys(assignments).length < total) { setMessage("Match every word before checking."); return false; }
      setMessage(""); return true;
    },
  });

  const place = (targetIndex, wordIndex = selected) => {
    if (wordIndex === null || wordIndex === undefined || scoring.submitted) return;
    setAssignments((current) => {
      const next = { ...current };
      Object.keys(next).forEach((key) => { if (next[key] === wordIndex) delete next[key]; });
      next[targetIndex] = wordIndex;
      return next;
    });
    setSelected(null);
  };

  const assignedWords = new Set(Object.values(assignments));
  const reset = () => { setAssignments({}); setSelected(null); setMessage(""); scoring.resetResult(); };
  return (
    <section className="rounded-[30px] border bg-white p-5 shadow-[0_14px_34px_rgba(92,52,30,0.08)] sm:p-7" style={{ borderColor: unit.palette.border }}>
      <h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>{type === "picture" ? "Match Word – Picture" : "Match Word – Meaning"}</h2>
      <p className="mt-2 font-medium text-[#786B63]">Drag a word to a card. On phones, tap a word and then tap its matching card.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[22px] p-4" style={{ backgroundColor: unit.palette.soft }}>
          <p className="text-xs font-black uppercase tracking-[0.14em]" style={{ color: unit.palette.dark }}>Words</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {pairs.map((word, index) => <button key={word.word} type="button" draggable={!scoring.submitted} onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))} onClick={() => setSelected(index)} disabled={scoring.submitted || assignedWords.has(index)} className={`rounded-xl border-2 bg-white px-4 py-3 font-black transition disabled:opacity-35 ${selected === index ? "scale-[1.03]" : ""}`} style={{ borderColor: selected === index ? unit.palette.accent : unit.palette.border, color: unit.palette.dark }}>{word.word}</button>)}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {pairs.map((word, targetIndex) => {
            const assigned = assignments[targetIndex];
            const matchedWord = assigned === undefined ? null : pairs[assigned];
            let borderColor = unit.palette.border;
            if (scoring.submitted) borderColor = assigned === targetIndex ? "#2E9E61" : "#D75B66";
            return <button key={`${word.word}-target`} type="button" onDragOver={(event) => event.preventDefault()} onDrop={(event) => place(targetIndex, Number(event.dataTransfer.getData("text/plain")))} onClick={() => place(targetIndex)} disabled={scoring.submitted} className="min-h-[132px] rounded-[22px] border-2 bg-[#FFFCFA] p-4 text-center transition hover:-translate-y-0.5" style={{ borderColor }}><div className="text-5xl">{type === "picture" ? word.icon : "💬"}</div><p className="mt-2 text-sm font-bold text-[#756960]">{type === "picture" ? "Choose the matching word" : word.meaning}</p><div className="mt-3 rounded-xl bg-white px-3 py-2 font-black" style={{ color: matchedWord ? unit.palette.dark : "#A7988F" }}>{matchedWord?.word || "Drop / tap a word"}</div></button>;
          })}
        </div>
      </div>
      {message && <p className="mt-5 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-6 text-center"><ScoreButton onClick={scoring.submit} accent={unit.palette.accent}>Check Matches</ScoreButton></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={total} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </section>
  );
}

function Classification({ unit, onComplete }) {
  const items = unit.words.slice(0, 12);
  const [assignments, setAssignments] = useState({});
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const scoring = useScoredActivity({
    onComplete, activityId: "vocabulary-classification", activityType: "vocabulary", totalQuestions: items.length,
    getCorrectAnswers: () => items.reduce((sum, item, index) => sum + (assignments[index] === item.category ? 1 : 0), 0),
    onBeforeSubmit: () => { if (Object.keys(assignments).length < items.length) { setMessage("Put every word into a group."); return false; } setMessage(""); return true; },
  });
  const assign = (category, index = selected) => { if (index === null || index === undefined || scoring.submitted) return; setAssignments((current) => ({ ...current, [index]: category })); setSelected(null); };
  const reset = () => { setAssignments({}); setSelected(null); setMessage(""); scoring.resetResult(); };
  return (
    <section className="rounded-[30px] border bg-white p-5 shadow-[0_14px_34px_rgba(92,52,30,0.08)] sm:p-7" style={{ borderColor: unit.palette.border }}>
      <h2 className="text-2xl font-black" style={{ color: unit.palette.dark }}>Word Classification</h2>
      <p className="mt-2 font-medium text-[#786B63]">Drag each word to a group, or tap the word and then tap the group.</p>
      <div className="mt-5 flex flex-wrap gap-2 rounded-[22px] p-4" style={{ backgroundColor: unit.palette.soft }}>
        {items.map((item, index) => <button key={item.word} type="button" draggable={!scoring.submitted} onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))} onClick={() => setSelected(index)} disabled={scoring.submitted || assignments[index]} className="rounded-xl border-2 bg-white px-4 py-3 font-black disabled:opacity-35" style={{ borderColor: selected === index ? unit.palette.accent : unit.palette.border, color: unit.palette.dark }}>{item.icon} {item.word}</button>)}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {unit.categories.map((category) => {
          const assigned = items.map((item, index) => ({ item, index })).filter(({ index }) => assignments[index] === category);
          return <button key={category} type="button" onDragOver={(event) => event.preventDefault()} onDrop={(event) => assign(category, Number(event.dataTransfer.getData("text/plain")))} onClick={() => assign(category)} disabled={scoring.submitted} className="min-h-[190px] rounded-[24px] border-2 bg-[#FFFCFA] p-4 text-left" style={{ borderColor: unit.palette.border }}><h3 className="font-black" style={{ color: unit.palette.dark }}>{category}</h3><div className="mt-3 flex flex-wrap gap-2">{assigned.length === 0 && <span className="text-sm font-semibold text-[#9C8C82]">Drop words here</span>}{assigned.map(({ item, index }) => { const correct = item.category === category; return <span key={item.word} className="rounded-xl border px-3 py-2 text-sm font-black" style={scoring.submitted ? { borderColor: correct ? "#2E9E61" : "#D75B66", backgroundColor: correct ? "#EAF8F0" : "#FFF0F2", color: correct ? "#176A3D" : "#9F3040" } : { borderColor: unit.palette.border, backgroundColor: "white", color: unit.palette.dark }}>{item.word}<button type="button" onClick={(event) => { event.stopPropagation(); setAssignments((current) => { const next = { ...current }; delete next[index]; return next; }); }} className="ml-2" disabled={scoring.submitted}>×</button></span>; })}</div></button>;
        })}
      </div>
      {message && <p className="mt-5 rounded-xl bg-[#FFF0E5] p-4 text-center font-bold text-[#9B4B22]">{message}</p>}
      {!scoring.submitted && <div className="mt-6 text-center"><ScoreButton onClick={scoring.submit} accent={unit.palette.accent}>Check Groups</ScoreButton></div>}
      <ResultPanel submitted={scoring.submitted} correct={scoring.correctAnswers} total={items.length} status={scoring.status} accent={unit.palette.accent} soft={unit.palette.soft} dark={unit.palette.dark} onReset={reset} />
    </section>
  );
}

function WordChallenge({ unit, speech, onComplete }) {
  const questions = useMemo(() => createMeaningQuestions(unit.words, 10), [unit]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [locked, setLocked] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [status, setStatus] = useState("idle");
  const finishingRef = useRef(false);

  const finish = async (finalScore = score) => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    setFinished(true);
    setStarted(false);
    if (!onComplete) return;
    try {
      setStatus("saving");
      await onComplete({ activityId: "vocabulary-challenge", activityType: "vocabulary", correctAnswers: finalScore, totalQuestions: questions.length });
      setStatus("saved");
    } catch (error) {
      console.error("Unable to save challenge:", error);
      setStatus("error");
    }
  };

  useEffect(() => {
    if (!started || finished) return undefined;
    const timer = window.setInterval(() => {
      setTimeLeft((value) => {
        if (value <= 1) { window.clearInterval(timer); finish(score); return 0; }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, finished, score]);

  const answer = (optionIndex) => {
    if (locked || finished) return;
    setLocked(true);
    setChosen(optionIndex);
    const correct = optionIndex === questions[index].answer;
    const nextScore = correct ? score + 1 : score;
    const nextStreak = correct ? streak + 1 : 0;
    setScore(nextScore);
    setStreak(nextStreak);
    setBestStreak((value) => Math.max(value, nextStreak));
    window.setTimeout(() => {
      if (index >= questions.length - 1) finish(nextScore);
      else { setIndex((value) => value + 1); setChosen(null); setLocked(false); }
    }, 500);
  };

  const start = () => { finishingRef.current = false; setStarted(true); setFinished(false); setTimeLeft(60); setIndex(0); setScore(0); setStreak(0); setBestStreak(0); setChosen(null); setLocked(false); setStatus("idle"); };
  const badge = score >= 9 ? "Vocabulary Champion 🥇" : score >= 7 ? "Word Explorer 🥈" : score >= 5 ? "Growing Learner 🥉" : "Keep Practising 🌱";

  if (!started && !finished) return <section className="rounded-[30px] border bg-white p-8 text-center shadow-[0_14px_34px_rgba(92,52,30,0.08)]" style={{ borderColor: unit.palette.border }}><div className="text-7xl">🏆</div><h2 className="mt-4 text-3xl font-black" style={{ color: unit.palette.dark }}>Vocabulary Challenge</h2><p className="mx-auto mt-3 max-w-xl font-medium leading-7 text-[#786B63]">Answer 10 questions in 60 seconds. Build a streak and earn a badge.</p><div className="mt-6"><ScoreButton onClick={start} accent={unit.palette.accent}>Start Challenge</ScoreButton></div></section>;

  if (finished) return <section className="rounded-[30px] border bg-white p-8 text-center shadow-[0_14px_34px_rgba(92,52,30,0.08)]" style={{ borderColor: unit.palette.border }}><div className="text-7xl">🏅</div><p className="mt-4 text-sm font-black uppercase tracking-[0.15em]" style={{ color: unit.palette.dark }}>{badge}</p><p className="mt-3 text-5xl font-black" style={{ color: unit.palette.dark }}>{score}/{questions.length}</p><p className="mt-2 font-bold text-[#6E625B]">Best streak: {bestStreak} 🔥</p>{status === "saving" && <p className="mt-3 font-bold">Saving...</p>}{status === "saved" && <p className="mt-3 font-bold text-emerald-700">✓ Progress saved.</p>}{status === "error" && <p className="mt-3 font-bold text-rose-700">Unable to save progress.</p>}<div className="mt-6"><ScoreButton onClick={start} accent={unit.palette.dark}>Play Again</ScoreButton></div></section>;

  const question = questions[index];
  return (
    <section className="rounded-[30px] border bg-white p-6 shadow-[0_14px_34px_rgba(92,52,30,0.08)] sm:p-8" style={{ borderColor: unit.palette.border }}>
      <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2"><span className="rounded-full px-4 py-2 font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>Question {index + 1}/10</span><span className="rounded-full bg-[#FFF0E5] px-4 py-2 font-black text-[#C95A1B]">⏱ {timeLeft}s</span></div><div className="flex gap-3 font-black"><span>Score: {score}</span><span>Streak: {streak} 🔥</span></div></div>
      <div className="mt-8 text-center"><p className="text-sm font-black uppercase tracking-[0.14em] text-[#8E7D73]">Choose the meaning</p><h2 className="mt-3 text-4xl font-black" style={{ color: unit.palette.dark }}>{question.prompt}</h2><button type="button" onClick={() => speech.speak(question.prompt, `challenge-${index}`, 0.74)} className="mt-4 rounded-xl px-4 py-2.5 font-black text-white" style={{ backgroundColor: unit.palette.accent }}>🔊 Hear word</button></div>
      <div className="mx-auto mt-7 grid max-w-3xl gap-3 sm:grid-cols-3">{question.options.map((option, optionIndex) => { let style = {}; if (locked && optionIndex === question.answer) style = { borderColor: "#2E9E61", backgroundColor: "#EAF8F0", color: "#176A3D" }; else if (locked && optionIndex === chosen) style = { borderColor: "#D75B66", backgroundColor: "#FFF0F2", color: "#9F3040" }; return <button key={option} type="button" onClick={() => answer(optionIndex)} disabled={locked} className="rounded-2xl border-2 border-[#E5DAD3] bg-white px-4 py-5 font-black shadow-sm transition hover:-translate-y-0.5" style={style}>{option}</button>; })}</div>
    </section>
  );
}

export default function Semester2VocabularyStudio({ unitNumber, onBack, onComplete }) {
  const unit = getSemester2Unit(unitNumber);
  const speech = useNaturalSpeech();
  const [mode, setMode] = useState("learn");
  const meaningQuestions = useMemo(() => createMeaningQuestions(unit.words), [unit]);
  const listeningQuestions = useMemo(() => createListeningQuestions(unit.words), [unit]);
  const contextQuestions = useMemo(() => createContextQuestions(unit.words), [unit]);
  const oddQuestions = useMemo(() => createOddQuestions(unit), [unit]);

  return (
    <Semester2ActivityFrame unit={unit} title="Vocabulary Studio" subtitle="Learn the unit vocabulary with pictures, separate word and example audio, matching, listening, context, classification, and a timed challenge. No free typing is required." icon="📚" onBack={() => { speech.stop(); onBack?.(); }}>
      <NaturalVoiceBar speech={speech} onPlayAll={() => speech.speakSequence(unit.words.flatMap((item) => [item.word, item.example]), "all-vocabulary", 0.8)} playAllLabel="Play All Words" />
      <nav className="mt-5 grid grid-cols-2 gap-2 rounded-[24px] border border-[#E6DAD2] bg-white p-3 shadow-sm sm:grid-cols-4 lg:grid-cols-8">
        {MODES.map((item) => <button key={item.id} type="button" onClick={() => { speech.stop(); setMode(item.id); }} className="rounded-xl px-3 py-3 text-sm font-black transition" style={mode === item.id ? { backgroundColor: unit.palette.accent, color: "white" } : { backgroundColor: "#FFF8F3", color: "#675B54" }}>{item.icon}<span className="ml-1.5">{item.label}</span></button>)}
      </nav>
      <div className="mt-6">
        {mode === "learn" && <LearnWords unit={unit} speech={speech} onComplete={onComplete} />}
        {mode === "picture" && <MatchPairs unit={unit} type="picture" onComplete={onComplete} />}
        {mode === "meaning" && <MatchPairs unit={unit} type="meaning" onComplete={onComplete} />}
        {mode === "listening" && <ChoiceQuiz unit={unit} questions={listeningQuestions} activityId="vocabulary-listening" title="Listen and Choose" speech={speech} onComplete={onComplete} />}
        {mode === "context" && <ChoiceQuiz unit={unit} questions={contextQuestions} activityId="vocabulary-context" title="Choose the Correct Word" speech={speech} onComplete={onComplete} />}
        {mode === "classification" && <Classification unit={unit} onComplete={onComplete} />}
        {mode === "odd" && <ChoiceQuiz unit={unit} questions={oddQuestions} activityId="vocabulary-odd" title="Odd One Out" speech={speech} onComplete={onComplete} />}
        {mode === "challenge" && <WordChallenge unit={unit} speech={speech} onComplete={onComplete} />}
      </div>
    </Semester2ActivityFrame>
  );
}
