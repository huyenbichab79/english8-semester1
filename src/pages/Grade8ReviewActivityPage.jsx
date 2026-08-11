import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const preferredVoiceNames = [
  "natural",
  "neural",
  "online",
  "jenny",
  "aria",
  "ava",
  "samantha",
  "zira",
  "victoria",
  "susan",
  "karen",
  "female",
];

export default function Grade8ReviewActivityPage({
  reviewNumber,
  activity,
  accent,
  accentDark,
  accentSoft,
  onBack,
  onComplete,
}) {
  const [currentIndex, setCurrentIndex] =
    useState(0);
  const [answers, setAnswers] =
    useState({});
  const [submitted, setSubmitted] =
    useState(false);
  const [message, setMessage] =
    useState("");
  const [voices, setVoices] =
    useState([]);
  const [
    selectedVoiceName,
    setSelectedVoiceName,
  ] = useState("");
  const [speakingKey, setSpeakingKey] =
    useState(null);
  const [isPaused, setIsPaused] =
    useState(false);

  const selectedVoiceRef = useRef(null);
  const speechSessionRef = useRef(0);

  const speechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;

  const questions =
    activity.questions || [];

  const allowAudio = ["vocabulary", "reading"].includes(activity.id);

  const currentQuestion =
    questions[currentIndex];

  const totalQuestions =
    questions.length;

  const answeredCount =
    Object.keys(answers).length;

  const correctAnswers = useMemo(
    () =>
      questions.filter(
        (question) =>
          answers[question.id] ===
          question.answer
      ).length,
    [answers, questions]
  );

  const englishVoices = useMemo(
    () =>
      voices.filter((voice) =>
        voice.lang
          ?.toLowerCase()
          .startsWith("en")
      ),
    [voices]
  );

  useEffect(() => {
    if (!speechSupported) {
      return undefined;
    }

    const loadVoices = () => {
      const available =
        window.speechSynthesis.getVoices();

      const english =
        available.filter((voice) =>
          voice.lang
            ?.toLowerCase()
            .startsWith("en")
        );

      setVoices(available);

      setSelectedVoiceName(
        (currentName) => {
          if (
            english.some(
              (voice) =>
                voice.name ===
                currentName
            )
          ) {
            return currentName;
          }

          const preferred =
            english.find(
              (voice) =>
                voice.lang
                  .toLowerCase()
                  .startsWith("en-us") &&
                preferredVoiceNames.some(
                  (name) =>
                    voice.name
                      .toLowerCase()
                      .includes(name)
                )
            ) ||
            english.find(
              (voice) =>
                voice.lang
                  .toLowerCase()
                  .startsWith("en-us")
            ) ||
            english.find(
              (voice) =>
                preferredVoiceNames.some(
                  (name) =>
                    voice.name
                      .toLowerCase()
                      .includes(name)
                )
            ) ||
            english[0];

          return preferred?.name || "";
        }
      );
    };

    loadVoices();

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      loadVoices
    );

    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        loadVoices
      );
      speechSessionRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, [speechSupported]);

  useEffect(() => {
    selectedVoiceRef.current =
      englishVoices.find(
        (voice) =>
          voice.name ===
          selectedVoiceName
      ) ||
      englishVoices[0] ||
      null;
  }, [
    englishVoices,
    selectedVoiceName,
  ]);

  const stopSpeech = () => {
    if (!speechSupported) {
      return;
    }

    speechSessionRef.current += 1;
    window.speechSynthesis.cancel();
    setSpeakingKey(null);
    setIsPaused(false);
  };

  const makeUtterance = (
    text,
    rate = 0.86
  ) => {
    const utterance =
      new SpeechSynthesisUtterance(
        text
          .replace(/\s+/g, " ")
          .trim()
      );

    utterance.lang =
      selectedVoiceRef.current?.lang ||
      "en-US";
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    if (selectedVoiceRef.current) {
      utterance.voice =
        selectedVoiceRef.current;
    }

    return utterance;
  };

  const speak = (
    text,
    key,
    rate = 0.86
  ) => {
    if (
      !speechSupported ||
      !text?.trim()
    ) {
      return;
    }

    stopSpeech();

    const session =
      speechSessionRef.current;
    const utterance =
      makeUtterance(text, rate);

    setSpeakingKey(key);

    utterance.onend = () => {
      if (
        session ===
        speechSessionRef.current
      ) {
        setSpeakingKey(null);
        setIsPaused(false);
      }
    };

    utterance.onerror =
      utterance.onend;

    window.speechSynthesis.speak(
      utterance
    );
  };

  const speakSequence = (
    texts,
    key
  ) => {
    const validTexts =
      texts.filter(
        (text) =>
          typeof text === "string" &&
          text.trim()
      );

    if (
      !speechSupported ||
      validTexts.length === 0
    ) {
      return;
    }

    stopSpeech();

    const session =
      speechSessionRef.current;

    setSpeakingKey(key);

    const playNext = (index) => {
      if (
        session !==
        speechSessionRef.current
      ) {
        return;
      }

      if (
        index >= validTexts.length
      ) {
        setSpeakingKey(null);
        return;
      }

      const utterance =
        makeUtterance(
          validTexts[index],
          0.86
        );

      utterance.onend = () =>
        playNext(index + 1);
      utterance.onerror = () =>
        playNext(index + 1);

      window.speechSynthesis.speak(
        utterance
      );
    };

    playNext(0);
  };

  const pauseResume = () => {
    if (
      !speechSupported ||
      speakingKey === null
    ) {
      return;
    }

    if (
      window.speechSynthesis.paused
    ) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const selectAnswer = (option) => {
    if (submitted) {
      return;
    }

    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: option,
    }));
    setMessage("");
  };

  const submitAnswers = async () => {
    if (
      answeredCount <
      totalQuestions
    ) {
      setMessage(
        `Please answer all ${totalQuestions} questions.`
      );
      return;
    }

    stopSpeech();
    setSubmitted(true);
    setMessage("");

    if (onComplete) {
      try {
        await onComplete({
          activityId: activity.id,
          activityType: activity.id,
          correctAnswers,
          totalQuestions,
        });
      } catch (error) {
        console.error("Unable to save review activity:", error);
      }
    }
  };

  const restart = () => {
    stopSpeech();
    setCurrentIndex(0);
    setAnswers({});
    setSubmitted(false);
    setMessage("");
  };

  const handleBack = () => {
    stopSpeech();
    onBack?.();
  };

  const selectedAnswer =
    currentQuestion
      ? answers[currentQuestion.id]
      : null;

  const progress =
    totalQuestions > 0
      ? Math.round(
          ((currentIndex + 1) /
            totalQuestions) *
            100
        )
      : 0;

  return (
    <main className="min-h-screen bg-[#F6F7F4] px-4 py-6 text-[#314642] sm:px-6 lg:px-10">
      <section className="mx-auto max-w-5xl">
        <header
          className="rounded-[32px] border-2 bg-white p-5 shadow-[0_18px_42px_rgba(49,70,66,0.13)] sm:p-7"
          style={{
            borderColor: accent,
          }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex w-fit items-center gap-2 rounded-2xl border-2 bg-white px-5 py-3 font-black shadow-sm transition hover:-translate-y-0.5"
              style={{
                borderColor: accent,
                color: accentDark,
              }}
            >
              <span className="text-xl">
                ←
              </span>
              Back to Review{" "}
              {reviewNumber}
            </button>

            <span
              className="w-fit rounded-full px-4 py-2 text-sm font-black"
              style={{
                backgroundColor:
                  accentSoft,
                color: accentDark,
              }}
            >
              {activity.detail}
            </span>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl"
              style={{
                backgroundColor:
                  accentSoft,
              }}
            >
              {activity.icon}
            </div>

            <div>
              <p
                className="text-sm font-black uppercase tracking-[0.16em]"
                style={{
                  color: accentDark,
                }}
              >
                English 8 · Review{" "}
                {reviewNumber} · Activity{" "}
                {activity.number}
              </p>

              <h1 className="mt-2 text-3xl font-black text-[#3E5D5A] sm:text-5xl">
                {activity.title}
              </h1>

              <p className="mt-3 max-w-3xl font-medium leading-7 text-[#657772]">
                {activity.description}
              </p>
            </div>
          </div>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#E4E9E4]">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progress}%`,
                backgroundColor: accent,
              }}
            />
          </div>

          <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm font-bold text-[#788984]">
            <span>
              Question{" "}
              {currentIndex + 1} of{" "}
              {totalQuestions}
            </span>
            <span>
              Answered{" "}
              {answeredCount}/
              {totalQuestions}
            </span>
          </div>
        </header>

        {allowAudio && (activity.passage ||
          activity.audioText) && (
          <section className="mt-6 rounded-[28px] border border-[#D4DDD7] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p
                  className="text-sm font-black uppercase tracking-[0.16em]"
                  style={{
                    color: accentDark,
                  }}
                >
                  {activity.hidePassage
                    ? "Listening"
                    : "Reading & Listening"}
                </p>

                <h2 className="mt-1 text-2xl font-black text-[#3E5D5A]">
                  {activity.hidePassage
                    ? "Listen carefully"
                    : "Read or listen to the passage"}
                </h2>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-black text-[#536A64]">
                  English voice
                </span>

                <select
                  value={
                    selectedVoiceName
                  }
                  onChange={(event) => {
                    stopSpeech();
                    setSelectedVoiceName(
                      event.target.value
                    );
                  }}
                  className="max-w-full rounded-xl border border-[#C9D4CE] bg-white px-3 py-2.5 text-sm font-bold text-[#314642]"
                >
                  {englishVoices.length ===
                    0 && (
                    <option value="">
                      Default English
                      voice
                    </option>
                  )}

                  {englishVoices.map(
                    (voice) => (
                      <option
                        key={`${voice.name}-${voice.lang}`}
                        value={voice.name}
                      >
                        {voice.name} (
                        {voice.lang})
                      </option>
                    )
                  )}
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  speak(
                    activity.audioText ||
                      activity.passage,
                    "passage",
                    0.82
                  )
                }
                className="rounded-xl px-5 py-3 font-black text-white shadow-sm"
                style={{
                  backgroundColor:
                    accentDark,
                }}
              >
                {speakingKey ===
                "passage"
                  ? "🔊 Playing"
                  : "▶ Play Passage"}
              </button>

              <button
                type="button"
                onClick={pauseResume}
                disabled={
                  speakingKey === null
                }
                className="rounded-xl border border-[#C9D4CE] bg-white px-5 py-3 font-black text-[#536A64] disabled:opacity-40"
              >
                {isPaused
                  ? "▶ Resume"
                  : "⏸ Pause"}
              </button>

              <button
                type="button"
                onClick={stopSpeech}
                disabled={
                  speakingKey === null
                }
                className="rounded-xl border border-[#C9D4CE] bg-[#F7F8F5] px-5 py-3 font-black text-[#536A64] disabled:opacity-40"
              >
                ⏹ Stop
              </button>
            </div>

            {!activity.hidePassage && (
              <div className="mt-5 whitespace-pre-line rounded-2xl bg-[#F7F8F5] p-5 font-medium leading-8 text-[#5D706A]">
                {activity.passage}
              </div>
            )}
          </section>
        )}

        {currentQuestion && (
          <section className="mt-6 rounded-[30px] border border-[#D4DDD7] bg-white p-5 shadow-[0_14px_32px_rgba(62,93,90,0.10)] sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-black"
                  style={{
                    backgroundColor:
                      accentSoft,
                    color: accentDark,
                  }}
                >
                  {currentIndex + 1}
                </div>

                <div>
                  <p
                    className="text-xs font-black uppercase tracking-[0.15em]"
                    style={{
                      color: accentDark,
                    }}
                  >
                    {currentQuestion.skill ||
                      activity.shortLabel}
                  </p>

                  <h2 className="mt-2 text-xl font-black leading-8 text-[#314642] sm:text-2xl">
                    {
                      currentQuestion.prompt
                    }
                  </h2>
                </div>
              </div>

              {allowAudio && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speak(
                        currentQuestion.prompt,
                        "question",
                        0.84
                      )
                    }
                    className="rounded-xl px-3 py-2 text-sm font-black text-white"
                    style={{ backgroundColor: accentDark }}
                  >
                    🔊 Question
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      speakSequence(
                        currentQuestion.options.map(
                          (option, index) =>
                            `Option ${String.fromCharCode(65 + index)}. ${option}`
                        ),
                        "options"
                      )
                    }
                    className="rounded-xl px-3 py-2 text-sm font-black text-white"
                    style={{ backgroundColor: accent }}
                  >
                    🔊 Options
                  </button>
                </div>
              )}
            </div>

            <div className="mt-5 grid gap-3">
              {currentQuestion.options.map(
                (option) => {
                  const isSelected =
                    selectedAnswer ===
                    option;
                  const isCorrect =
                    option ===
                    currentQuestion.answer;

                  let classes =
                    "border-[#D7DFDA] bg-[#FAFBF8] text-[#5A6E68] hover:border-[#9FB1A9]";

                  if (
                    isSelected &&
                    !submitted
                  ) {
                    classes =
                      "border-[#3E5D5A] bg-[#EEF2ED] text-[#3E5D5A]";
                  }

                  if (
                    submitted &&
                    isCorrect
                  ) {
                    classes =
                      "border-emerald-400 bg-emerald-50 text-emerald-800";
                  }

                  if (
                    submitted &&
                    isSelected &&
                    !isCorrect
                  ) {
                    classes =
                      "border-rose-300 bg-rose-50 text-rose-700";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        selectAnswer(
                          option
                        )
                      }
                      className={`rounded-2xl border-2 px-4 py-3 text-left font-bold leading-6 transition ${classes}`}
                    >
                      {option}
                    </button>
                  );
                }
              )}
            </div>

            {submitted && (
              <div
                className="mt-5 rounded-2xl border-l-4 bg-[#F7F8F5] p-4"
                style={{
                  borderLeftColor:
                    accent,
                }}
              >
                <p className="font-black text-[#3E5D5A]">
                  Correct answer:{" "}
                  {
                    currentQuestion.answer
                  }
                </p>

                <p className="mt-2 font-medium leading-7 text-[#657772]">
                  {
                    currentQuestion.explanation
                  }
                </p>
              </div>
            )}
          </section>
        )}

        <section className="mt-6 rounded-[28px] border border-[#D4DDD7] bg-white p-5 shadow-sm">
          {message && (
            <p className="mb-4 rounded-xl bg-[#FBF1EB] px-4 py-3 font-bold text-[#8E5F45]">
              {message}
            </p>
          )}

          {submitted && (
            <div className="mb-5 rounded-[24px] bg-[#EEF2ED] p-5 text-center">
              <p className="text-sm font-black uppercase tracking-[0.16em] text-[#70857E]">
                Your result
              </p>

              <p
                className="mt-2 text-4xl font-black"
                style={{
                  color: accentDark,
                }}
              >
                {correctAnswers}/
                {totalQuestions}
              </p>

              <p className="mt-2 font-bold text-[#657772]">
                {Math.round(
                  (correctAnswers /
                    totalQuestions) *
                    100
                )}
                %
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() =>
                setCurrentIndex(
                  (index) =>
                    Math.max(
                      0,
                      index - 1
                    )
                )
              }
              disabled={
                currentIndex === 0
              }
              className="rounded-xl border border-[#C9D4CE] bg-white px-5 py-3 font-black text-[#5D706A] disabled:opacity-40"
            >
              ← Previous
            </button>

            <div className="flex flex-col gap-3 sm:flex-row">
              {submitted ? (
                <button
                  type="button"
                  onClick={restart}
                  className="rounded-xl bg-[#3E5D5A] px-6 py-3 font-black text-white"
                >
                  Try Again
                </button>
              ) : (
                <button
                  type="button"
                  onClick={
                    submitAnswers
                  }
                  className="rounded-xl px-6 py-3 font-black text-white shadow-sm"
                  style={{
                    backgroundColor:
                      accent,
                  }}
                >
                  Check Answers
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentIndex(
                    (index) =>
                      Math.min(
                        totalQuestions -
                          1,
                        index + 1
                      )
                  )
                }
                disabled={
                  currentIndex ===
                  totalQuestions - 1
                }
                className="rounded-xl bg-[#B77952] px-5 py-3 font-black text-white disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
