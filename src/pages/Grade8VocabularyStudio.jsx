import { useMemo, useState } from "react";

import NaturalVoiceBar from "../components/NaturalVoiceBar";
import useNaturalSpeech from "../hooks/useNaturalSpeech";
import { vocabularyData } from "../data/vocabularyData";

function normaliseWord(word, groupTitle) {
  return {
    word: word.word,
    phonetic: word.phonetic || "",
    meaning: word.meaning || "",
    example: word.example || "",
    translation: word.translation || "",
    icon: word.icon || "🔤",
    type: word.type || "",
    groupTitle,
  };
}

function rotateOptions(values, answer, seed, size = 4) {
  const unique = [...new Set(values.filter(Boolean).filter((item) => item !== answer))];
  const selected = [];

  for (let offset = 0; offset < unique.length && selected.length < size - 1; offset += 1) {
    selected.push(unique[(seed + offset * 3) % unique.length]);
  }

  const options = [...selected, answer];
  const shift = options.length ? seed % options.length : 0;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

function createMeaningQuestions(words) {
  const wordNames = words.map((item) => item.word);
  return words.slice(0, 12).map((item, index) => ({
    id: `meaning-${index}`,
    prompt: item.meaning,
    answer: item.word,
    options: rotateOptions(wordNames, item.word, index),
    audioText: item.word,
  }));
}

function createListeningQuestions(words) {
  const wordNames = words.map((item) => item.word);
  return words.slice(0, 12).map((item, index) => ({
    id: `listen-${index}`,
    prompt: "Listen and choose the word you hear.",
    answer: item.word,
    options: rotateOptions(wordNames, item.word, index + 2),
    audioText: item.word,
  }));
}

function createContextQuestions(data, words) {
  if (data.practiceQuestions?.length) {
    return data.practiceQuestions.slice(0, 12).map((item, index) => ({
      id: `context-${index}`,
      prompt: item.question || item.sentence || "Choose the correct word.",
      answer: item.answer,
      options: item.options || [],
      explanation: item.explanation || "Use the word that best fits the context.",
    }));
  }

  const wordNames = words.map((item) => item.word);
  return words.slice(0, 10).map((item, index) => {
    const escaped = item.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const prompt = item.example
      ? item.example.replace(new RegExp(escaped, "i"), "______")
      : `Choose the word that means “${item.meaning}”.`;

    return {
      id: `context-${index}`,
      prompt,
      answer: item.word,
      options: rotateOptions(wordNames, item.word, index + 1),
      explanation: item.translation || item.meaning,
    };
  });
}

function createGroupQuestions(data, words) {
  if (data.groups.length > 1) {
    const groupTitles = data.groups.map((group) => group.title);
    return words.slice(0, 12).map((item, index) => ({
      id: `group-${index}`,
      prompt: `Which vocabulary group does “${item.word}” belong to?`,
      answer: item.groupTitle,
      options: rotateOptions(groupTitles, item.groupTitle, index, Math.min(4, groupTitles.length)),
      explanation: `${item.word} belongs to the “${item.groupTitle}” group.`,
    }));
  }

  return words.slice(0, 10).map((item, index) => ({
    id: `group-${index}`,
    prompt: `Which meaning matches “${item.word}”?`,
    answer: item.meaning,
    options: rotateOptions(words.map((word) => word.meaning), item.meaning, index),
    explanation: `${item.word}: ${item.meaning}`,
  }));
}

function QuizPractice({
  title,
  subtitle,
  questions,
  accent,
  accentDark,
  accentSoft,
  speech,
  listeningMode = false,
  onComplete,
  activityId,
}) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const correctAnswers = questions.filter(
    (question) => answers[question.id] === question.answer
  ).length;

  const submit = async () => {
    if (Object.keys(answers).length < questions.length) {
      setMessage("Please answer all questions before checking your work.");
      return;
    }

    setSubmitted(true);
    setMessage("");

    if (!onComplete) return;

    try {
      setStatus("saving");
      await onComplete({
        activityId,
        activityType: "vocabulary",
        correctAnswers,
        totalQuestions: questions.length,
      });
      setStatus("saved");
    } catch (error) {
      console.error("Unable to save vocabulary practice:", error);
      setStatus("error");
    }
  };

  const reset = () => {
    speech.stop();
    setAnswers({});
    setSubmitted(false);
    setStatus("idle");
    setMessage("");
  };

  return (
    <section className="rounded-[30px] border border-[#D8E2DC] bg-white p-5 shadow-[0_14px_34px_rgba(53,95,82,0.10)] sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em]" style={{ color: accentDark }}>
            Vocabulary practice
          </p>
          <h2 className="mt-2 text-3xl font-black text-[#314A42]">{title}</h2>
          <p className="mt-2 font-medium leading-7 text-[#6B7D76]">{subtitle}</p>
        </div>
        <span className="w-fit rounded-full px-4 py-2 text-sm font-black" style={{ backgroundColor: accentSoft, color: accentDark }}>
          {questions.length} questions
        </span>
      </div>

      <div className="mt-6 space-y-5">
        {questions.map((question, index) => {
          const selected = answers[question.id];
          return (
            <article key={question.id} className="rounded-2xl border border-[#DDE5E0] bg-[#FBFCFA] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-black" style={{ backgroundColor: accentSoft, color: accentDark }}>
                    {index + 1}
                  </span>
                  <p className="font-black leading-7 text-[#344B43]">{question.prompt}</p>
                </div>

                {listeningMode && (
                  <button
                    type="button"
                    onClick={() => speech.speak(question.audioText, `listen-${question.id}`, 0.78)}
                    className="w-fit rounded-xl px-4 py-2 text-sm font-black text-white shadow-sm"
                    style={{ backgroundColor: accentDark }}
                  >
                    🔊 Listen
                  </button>
                )}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {question.options.map((option) => {
                  const isSelected = selected === option;
                  const isCorrect = option === question.answer;
                  let classes = "border-[#D8E2DC] bg-white text-[#5A6F67] hover:border-[#9CB1A8]";

                  if (isSelected && !submitted) {
                    classes = "border-[#527567] bg-[#EEF4F0] text-[#314A42]";
                  }
                  if (submitted && isCorrect) {
                    classes = "border-emerald-400 bg-emerald-50 text-emerald-800";
                  }
                  if (submitted && isSelected && !isCorrect) {
                    classes = "border-rose-300 bg-rose-50 text-rose-700";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        if (submitted) return;
                        setAnswers((current) => ({ ...current, [question.id]: option }));
                        setMessage("");
                      }}
                      className={`rounded-xl border-2 px-4 py-3 text-left font-bold transition ${classes}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {submitted && question.explanation && (
                <p className="mt-3 rounded-xl bg-[#F3F6F3] px-4 py-3 text-sm font-semibold leading-6 text-[#657970]">
                  {question.explanation}
                </p>
              )}
            </article>
          );
        })}
      </div>

      {message && <p className="mt-5 rounded-xl bg-[#FFF2E8] p-4 font-bold text-[#9A633F]">{message}</p>}

      {submitted && (
        <div className="mt-6 rounded-2xl p-5 text-center" style={{ backgroundColor: accentSoft }}>
          <p className="text-sm font-black uppercase tracking-[0.15em]" style={{ color: accentDark }}>Your result</p>
          <p className="mt-2 text-4xl font-black" style={{ color: accentDark }}>{correctAnswers}/{questions.length}</p>
          <p className="mt-2 font-bold text-[#60736B]">{Math.round((correctAnswers / questions.length) * 100)}%</p>
          {status === "error" && <p className="mt-2 font-bold text-rose-700">The activity is complete, but progress could not be saved.</p>}
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {!submitted ? (
          <button type="button" onClick={submit} className="rounded-2xl px-7 py-3.5 font-black text-white shadow-md" style={{ backgroundColor: accent }}>
            Check Answers
          </button>
        ) : (
          <button type="button" onClick={reset} className="rounded-2xl px-7 py-3.5 font-black text-white shadow-md" style={{ backgroundColor: accentDark }}>
            Try Again
          </button>
        )}
      </div>
    </section>
  );
}

export default function Grade8VocabularyStudio({
  unitNumber,
  onBack,
  onComplete,
}) {
  const data = vocabularyData[unitNumber];
  const speech = useNaturalSpeech();
  const [mode, setMode] = useState("learn");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [learnStatus, setLearnStatus] = useState("idle");

  const words = useMemo(
    () => data.groups.flatMap((group) => group.words.map((word) => normaliseWord(word, group.title))),
    [data]
  );

  const meaningQuestions = useMemo(() => createMeaningQuestions(words), [words]);
  const listeningQuestions = useMemo(() => createListeningQuestions(words), [words]);
  const contextQuestions = useMemo(() => createContextQuestions(data, words), [data, words]);
  const groupQuestions = useMemo(() => createGroupQuestions(data, words), [data, words]);

  const currentWord = words[currentIndex];

  const modes = [
    { id: "learn", label: "Learn & Listen", icon: "🎧" },
    { id: "meaning", label: "Word–Meaning", icon: "🧩" },
    { id: "listening", label: "Listen & Choose", icon: "🔊" },
    { id: "context", label: "In Context", icon: "📝" },
    { id: "groups", label: "Word Groups", icon: "🗂️" },
  ];

  const completeLearn = async () => {
    if (!onComplete) return;
    try {
      setLearnStatus("saving");
      await onComplete({
        activityId: "vocabulary-learn-listen",
        activityType: "vocabulary",
        correctAnswers: words.length,
        totalQuestions: words.length,
      });
      setLearnStatus("saved");
    } catch (error) {
      console.error("Unable to save Learn & Listen:", error);
      setLearnStatus("error");
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F7F3] px-4 py-6 text-[#314A42] sm:px-6 lg:px-10">
      <section className="mx-auto max-w-6xl">
        <header className="rounded-[32px] border-2 bg-white p-5 shadow-[0_16px_38px_rgba(49,74,66,0.10)] sm:p-7" style={{ borderColor: data.accent }}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={() => { speech.stop(); onBack?.(); }} className="w-fit rounded-2xl border-2 bg-white px-5 py-3 font-black shadow-sm" style={{ borderColor: data.accent, color: data.accentDark }}>
              ← Back to Unit {unitNumber}
            </button>
            <span className="w-fit rounded-full px-4 py-2 text-sm font-black" style={{ backgroundColor: data.accentSoft, color: data.accentDark }}>
              {words.length} original words
            </span>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl" style={{ backgroundColor: data.accentSoft }}>
              {data.icon}
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em]" style={{ color: data.accentDark }}>English 8 · Unit {unitNumber}</p>
              <h1 className="mt-2 text-3xl font-black sm:text-5xl">Vocabulary Studio</h1>
              <p className="mt-2 text-lg font-bold" style={{ color: data.accentDark }}>{data.title}</p>
              <p className="mt-3 max-w-3xl font-medium leading-7 text-[#6A7D75]">
                Learn the original vocabulary, practise pronunciation, and review the words through several guided activities. No free typing is required.
              </p>
            </div>
          </div>
        </header>

        <div className="mt-5">
          <NaturalVoiceBar
            speech={speech}
            onPlayAll={() => speech.speakSequence(words.flatMap((item) => [item.word, item.example]), "vocabulary-all", 0.8)}
            playAllLabel="Play All Words"
          />
        </div>

        <nav className="mt-5 grid grid-cols-2 gap-2 rounded-[24px] border border-[#D8E2DC] bg-white p-3 shadow-sm sm:grid-cols-5">
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { speech.stop(); setMode(item.id); }}
              className="rounded-xl px-3 py-3 text-sm font-black transition"
              style={mode === item.id ? { backgroundColor: data.accent, color: "white" } : { backgroundColor: "#F5F7F3", color: "#536A62" }}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <section className="mt-6">
          {mode === "learn" && (
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <article className="rounded-[30px] border border-[#D8E2DC] bg-white p-6 shadow-[0_14px_34px_rgba(53,95,82,0.10)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full px-4 py-2 text-sm font-black" style={{ backgroundColor: data.accentSoft, color: data.accentDark }}>
                    Word {currentIndex + 1}/{words.length}
                  </span>
                  <span className="text-5xl">{currentWord.icon}</span>
                </div>

                <div className="mt-6 text-center">
                  <h2 className="text-4xl font-black sm:text-5xl" style={{ color: data.accentDark }}>{currentWord.word}</h2>
                  <p className="mt-3 text-lg font-semibold text-[#7A8B84]">{currentWord.phonetic}</p>
                  {currentWord.type && <p className="mt-2 text-sm font-black uppercase tracking-[0.12em] text-[#8A9892]">{currentWord.type}</p>}

                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={() => speech.speak(currentWord.word, "word", 0.76)} className="rounded-xl px-5 py-3 font-black text-white shadow-sm" style={{ backgroundColor: data.accentDark }}>
                      🔊 Word Audio
                    </button>
                    <button type="button" onClick={() => speech.speak(currentWord.example, "example", 0.82)} className="rounded-xl px-5 py-3 font-black text-white shadow-sm" style={{ backgroundColor: data.accent }}>
                      🔊 Example Audio
                    </button>
                  </div>
                </div>

                <div className="mt-7 rounded-2xl p-5" style={{ backgroundColor: data.accentSoft }}>
                  <p className="text-xs font-black uppercase tracking-[0.15em]" style={{ color: data.accentDark }}>Vietnamese meaning</p>
                  <p className="mt-2 text-xl font-black text-[#344B43]">{currentWord.meaning}</p>
                </div>

                <div className="mt-4 rounded-2xl border border-[#D8E2DC] bg-[#FBFCFA] p-5">
                  <p className="font-black leading-7 text-[#344B43]">{currentWord.example}</p>
                  {currentWord.translation && <p className="mt-2 font-medium leading-6 text-[#788A83]">{currentWord.translation}</p>}
                  <p className="mt-3 text-xs font-black uppercase tracking-[0.12em] text-[#8A9892]">Group: {currentWord.groupTitle}</p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setCurrentIndex((index) => (index === 0 ? words.length - 1 : index - 1))} className="rounded-xl border border-[#C9D6CF] bg-white px-4 py-3 font-black text-[#586E65]">← Previous</button>
                  <button type="button" onClick={() => setCurrentIndex((index) => (index === words.length - 1 ? 0 : index + 1))} className="rounded-xl px-4 py-3 font-black text-white" style={{ backgroundColor: data.accent }}>Next →</button>
                </div>
              </article>

              <aside className="space-y-5">
                <article className="rounded-[28px] border border-[#D8E2DC] bg-white p-6 shadow-sm">
                  <p className="text-sm font-black uppercase tracking-[0.15em]" style={{ color: data.accentDark }}>Vocabulary groups</p>
                  <div className="mt-4 space-y-3">
                    {data.groups.map((group) => (
                      <div key={group.title} className="rounded-2xl border border-[#DDE5E0] bg-[#FBFCFA] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-black text-[#3B5149]">{group.icon} {group.title}</p>
                          <span className="rounded-full px-3 py-1 text-xs font-black" style={{ backgroundColor: data.accentSoft, color: data.accentDark }}>{group.words.length} words</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="rounded-[28px] border border-[#D8E2DC] bg-white p-6 shadow-sm">
                  <p className="font-black text-[#3B5149]">Pronunciation practice</p>
                  <p className="mt-2 font-medium leading-7 text-[#6D7F78]">
                    Listen to the word first, then repeat it aloud. Use Example Audio to practise natural rhythm in a full sentence.
                  </p>
                  <button type="button" onClick={completeLearn} className="mt-5 w-full rounded-2xl px-5 py-3.5 font-black text-white shadow-md" style={{ backgroundColor: data.accent }}>
                    Complete Learn & Listen
                  </button>
                  {learnStatus === "error" && <p className="mt-3 text-center font-bold text-rose-700">Unable to save progress.</p>}
                </article>
              </aside>
            </div>
          )}

          {mode === "meaning" && <QuizPractice title="Word–Meaning Match" subtitle="Choose the word that matches each Vietnamese meaning." questions={meaningQuestions} accent={data.accent} accentDark={data.accentDark} accentSoft={data.accentSoft} speech={speech} onComplete={onComplete} activityId="vocabulary-meaning-match" />}
          {mode === "listening" && <QuizPractice title="Listen & Choose" subtitle="Listen to the natural English voice and choose the word you hear." questions={listeningQuestions} accent={data.accent} accentDark={data.accentDark} accentSoft={data.accentSoft} speech={speech} listeningMode onComplete={onComplete} activityId="vocabulary-listen-choose" />}
          {mode === "context" && <QuizPractice title="Vocabulary in Context" subtitle="Choose the word that completes each sentence or situation." questions={contextQuestions} accent={data.accent} accentDark={data.accentDark} accentSoft={data.accentSoft} speech={speech} onComplete={onComplete} activityId="vocabulary-context" />}
          {mode === "groups" && <QuizPractice title="Word Groups Challenge" subtitle="Sort and connect vocabulary by topic or meaning." questions={groupQuestions} accent={data.accent} accentDark={data.accentDark} accentSoft={data.accentSoft} speech={speech} onComplete={onComplete} activityId="vocabulary-groups" />}
        </section>
      </section>
    </main>
  );
}
