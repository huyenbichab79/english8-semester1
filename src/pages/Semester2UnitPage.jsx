import { useMemo } from "react";

import Grade8UnitShell from "./Grade8UnitShell";
import Semester2VocabularyStudio from "./Semester2VocabularyStudio";
import Semester2GrammarPage from "./Semester2GrammarPage";
import Semester2ListeningPage from "./Semester2ListeningPage";
import Semester2ReadingPage from "./Semester2ReadingPage";
import Semester2SpeakingPage from "./Semester2SpeakingPage";
import Semester2WritingPage from "./Semester2WritingPage";
import { getSemester2Unit } from "../data/semester2Units";

function activityComponent(Page, unitNumber) {
  return function UnitActivity(props) {
    return <Page {...props} unitNumber={unitNumber} />;
  };
}

export default function Semester2UnitPage({ unitNumber, studentInformation, onBack }) {
  const unit = getSemester2Unit(unitNumber);
  const activities = useMemo(() => [
    {
      id: "vocabulary",
      number: "01",
      icon: "📚",
      title: "Vocabulary Studio",
      shortLabel: "Vocabulary",
      description: "Learn words with pictures, phonetics, meanings, separate word/example audio, matching, listening, context, classification, odd-one-out, and a timed challenge.",
      detail: "8 activities · Vocabulary priority ⭐⭐⭐",
      activityType: "vocabulary",
      Component: activityComponent(Semester2VocabularyStudio, unitNumber),
    },
    {
      id: "grammar",
      number: "02",
      icon: "✍️",
      title: "Grammar Lab",
      shortLabel: "Grammar",
      description: `Practise ${unit.grammar.point} with multiple choice, drag-and-drop sentence building, correction, and structure recognition.`,
      detail: "4 guided task types",
      activityType: "grammar",
      Component: activityComponent(Semester2GrammarPage, unitNumber),
    },
    {
      id: "listening",
      number: "03",
      icon: "🎧",
      title: "Listening",
      shortLabel: "Listening",
      description: "Listen to natural English tracks and answer multiple-choice, True/False, and matching questions.",
      detail: "Natural voice · no typing",
      activityType: "listening",
      Component: activityComponent(Semester2ListeningPage, unitNumber),
    },
    {
      id: "reading",
      number: "04",
      icon: "📖",
      title: "Reading",
      shortLabel: "Reading",
      description: "Read a focused passage and complete 10 questions in three formats, including vocabulary in context.",
      detail: "10 questions · 3 task types",
      activityType: "reading",
      Component: activityComponent(Semester2ReadingPage, unitNumber),
    },
    {
      id: "speaking",
      number: "05",
      icon: "🗣️",
      title: "Speaking",
      shortLabel: "Speaking",
      description: "Use situation cards, choose suitable responses, and arrange a complete dialogue without free typing.",
      detail: "Situation cards · dialogue",
      activityType: "speaking",
      Component: activityComponent(Semester2SpeakingPage, unitNumber),
    },
    {
      id: "writing",
      number: "06",
      icon: "📝",
      title: "Guided Writing",
      shortLabel: "Writing",
      description: "Arrange sentences, choose suitable ideas, and complete a short paragraph using provided options.",
      detail: "Guided writing · no long typing",
      activityType: "writing",
      Component: activityComponent(Semester2WritingPage, unitNumber),
    },
  ], [unit.grammar.point, unitNumber]);

  return (
    <Grade8UnitShell
      unitNumber={unit.number}
      title={unit.title}
      icon={unit.icon}
      illustration={unit.illustration}
      summary={unit.summary}
      activities={activities}
      studentInformation={studentInformation}
      onBack={onBack}
    />
  );
}
