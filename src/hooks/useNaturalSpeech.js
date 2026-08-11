import { useEffect, useMemo, useRef, useState } from "react";

const NATURAL_MARKERS = [
  "natural",
  "neural",
  "online",
  "premium",
  "enhanced",
];

const PREFERRED_NAMES = [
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

function voiceScore(voice) {
  const name = (voice?.name || "").toLowerCase();
  const lang = (voice?.lang || "").toLowerCase();
  let score = 0;

  if (lang.startsWith("en-us")) score += 100;
  else if (lang.startsWith("en")) score += 55;

  if (NATURAL_MARKERS.some((marker) => name.includes(marker))) {
    score += 80;
  }

  const preferredIndex = PREFERRED_NAMES.findIndex((item) =>
    name.includes(item)
  );

  if (preferredIndex >= 0) {
    score += 50 - preferredIndex;
  }

  if (voice?.default) score += 8;
  if (voice?.localService === false) score += 5;

  return score;
}

export default function useNaturalSpeech() {
  const [voices, setVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState("");
  const [speakingKey, setSpeakingKey] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const sessionRef = useRef(0);
  const selectedVoiceRef = useRef(null);

  const supported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;

  const englishVoices = useMemo(
    () =>
      voices
        .filter((voice) => voice.lang?.toLowerCase().startsWith("en"))
        .sort((a, b) => voiceScore(b) - voiceScore(a)),
    [voices]
  );

  useEffect(() => {
    if (!supported) return undefined;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);

      const rankedEnglish = available
        .filter((voice) => voice.lang?.toLowerCase().startsWith("en"))
        .sort((a, b) => voiceScore(b) - voiceScore(a));

      setSelectedVoiceName((current) => {
        if (rankedEnglish.some((voice) => voice.name === current)) {
          return current;
        }
        return rankedEnglish[0]?.name || "";
      });
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      sessionRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  useEffect(() => {
    selectedVoiceRef.current =
      englishVoices.find((voice) => voice.name === selectedVoiceName) ||
      englishVoices[0] ||
      null;
  }, [englishVoices, selectedVoiceName]);

  const stop = () => {
    if (!supported) return;
    sessionRef.current += 1;
    window.speechSynthesis.cancel();
    setSpeakingKey(null);
    setIsPaused(false);
  };

  const createUtterance = (text, rate = 0.84) => {
    const utterance = new SpeechSynthesisUtterance(
      String(text || "").replace(/\s+/g, " ").trim()
    );

    utterance.lang = selectedVoiceRef.current?.lang || "en-US";
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    if (selectedVoiceRef.current) {
      utterance.voice = selectedVoiceRef.current;
    }

    return utterance;
  };

  const speak = (text, key = "single", rate = 0.84) => {
    if (!supported || !String(text || "").trim()) return;

    stop();
    const session = sessionRef.current;
    const utterance = createUtterance(text, rate);
    setSpeakingKey(key);

    const finish = () => {
      if (session === sessionRef.current) {
        setSpeakingKey(null);
        setIsPaused(false);
      }
    };

    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.speak(utterance);
  };

  const speakSequence = (texts, key = "sequence", rate = 0.82) => {
    const validTexts = (texts || []).filter((text) => String(text || "").trim());
    if (!supported || validTexts.length === 0) return;

    stop();
    const session = sessionRef.current;
    setSpeakingKey(key);

    const next = (index) => {
      if (session !== sessionRef.current) return;
      if (index >= validTexts.length) {
        setSpeakingKey(null);
        setIsPaused(false);
        return;
      }

      const utterance = createUtterance(validTexts[index], rate);
      utterance.onend = () => next(index + 1);
      utterance.onerror = () => next(index + 1);
      window.speechSynthesis.speak(utterance);
    };

    next(0);
  };

  const pauseResume = () => {
    if (!supported || speakingKey === null) return;

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  return {
    supported,
    englishVoices,
    selectedVoiceName,
    setSelectedVoiceName,
    speakingKey,
    isPaused,
    speak,
    speakSequence,
    pauseResume,
    stop,
  };
}
