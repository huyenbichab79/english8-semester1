import { useState } from "react";

export default function useScoredActivity({ onComplete, activityId, activityType, totalQuestions, getCorrectAnswers, onBeforeSubmit }) {
  const [submitted, setSubmitted] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [status, setStatus] = useState("idle");

  const submit = async () => {
    if (submitted) return;
    const allowed = onBeforeSubmit ? onBeforeSubmit() : true;
    if (allowed === false) return;

    const correct = Number(getCorrectAnswers()) || 0;
    setCorrectAnswers(correct);
    setSubmitted(true);

    if (!onComplete) return;
    try {
      setStatus("saving");
      await onComplete({ activityId, activityType, correctAnswers: correct, totalQuestions });
      setStatus("saved");
    } catch (error) {
      console.error(`Unable to save ${activityId}:`, error);
      setStatus("error");
    }
  };

  const resetResult = () => {
    setSubmitted(false);
    setCorrectAnswers(0);
    setStatus("idle");
  };

  return { submitted, correctAnswers, status, submit, resetResult };
}
