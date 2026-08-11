import Grade8UnitShell from "./Grade8UnitShell";
import Vocabulary6Page from "./Vocabulary6Page";
import Grammar6Page from "./Grammar6Page";
import Reading6Page from "./Reading6Page";
import Writing6Page from "./Writing6Page";
import Games6Page from "./Games6Page";
import Quiz6Page from "./Quiz6Page";

const activities = [
  {
    id: "vocabulary",
    number: "01",
    icon: "📖",
    title: "Vocabulary Studio",
    shortLabel: "Vocabulary",
    description: "Learn the original vocabulary and practise it through listening, matching, context, and word-group activities.",
    detail: "5 practice modes · natural audio",
    activityType: "vocabulary",
    Component: Vocabulary6Page,
  },
  {
    id: "grammar",
    number: "02",
    icon: "✍️",
    title: "Grammar",
    shortLabel: "Grammar",
    description: "Practise the key grammar points from this unit through guided activities.",
    detail: "Guided grammar practice",
    activityType: "grammar",
    Component: Grammar6Page,
  },
  {
    id: "reading",
    number: "03",
    icon: "📚",
    title: "Reading",
    shortLabel: "Reading",
    description: "Read the original passages, listen with a natural English voice, and complete comprehension tasks.",
    detail: "Reading · natural audio",
    activityType: "reading",
    Component: Reading6Page,
  },
  {
    id: "writing",
    number: "04",
    icon: "📝",
    title: "Writing",
    shortLabel: "Writing",
    description: "Build sentences and short texts through guided writing activities without audio.",
    detail: "Guided writing practice",
    activityType: "writing",
    Component: Writing6Page,
  },
  {
    id: "games",
    number: "05",
    icon: "🎮",
    title: "Games",
    shortLabel: "Games",
    description: "Review the unit through calm, interactive learning games.",
    detail: "Interactive review",
    activityType: "games",
    Component: Games6Page,
  },
  {
    id: "quiz",
    number: "06",
    icon: "🏆",
    title: "Quiz",
    shortLabel: "Quiz",
    description: "Check your understanding of the unit and review any difficult points.",
    detail: "Final unit check",
    activityType: "quiz",
    Component: Quiz6Page,
  },
];

export default function Unit6Page({ studentInformation, onBack }) {
  return (
    <Grade8UnitShell
      unitNumber={6}
      title="Lifestyles"
      icon="🌿"
      summary="Explore healthy, modern, traditional, urban, rural, and nomadic lifestyles around the world."
      activities={activities}
      studentInformation={studentInformation}
      onBack={onBack}
    />
  );
}
