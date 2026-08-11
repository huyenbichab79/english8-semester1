import Grade8UnitShell from "./Grade8UnitShell";
import Vocabulary2Page from "./Vocabulary2Page";
import Grammar2Page from "./Grammar2Page";
import Reading2Page from "./Reading2Page";
import Writing2Page from "./Writing2Page";
import Games2Page from "./Games2Page";
import Quiz2Page from "./Quiz2Page";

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
    Component: Vocabulary2Page,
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
    Component: Grammar2Page,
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
    Component: Reading2Page,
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
    Component: Writing2Page,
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
    Component: Games2Page,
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
    Component: Quiz2Page,
  },
];

export default function Unit2Page({ studentInformation, onBack }) {
  return (
    <Grade8UnitShell
      unitNumber={2}
      title="Life in the Countryside"
      icon="🌾"
      summary="Learn about farm work, countryside places, local people, animals, and the beauty of rural life."
      activities={activities}
      studentInformation={studentInformation}
      onBack={onBack}
    />
  );
}
