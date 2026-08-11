import Grade8UnitShell from "./Grade8UnitShell";
import Vocabulary5Page from "./Vocabulary5Page";
import Grammar5Page from "./Grammar5Page";
import Reading5Page from "./Reading5Page";
import Writing5Page from "./Writing5Page";
import Games5Page from "./Games5Page";
import Quiz5Page from "./Quiz5Page";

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
    Component: Vocabulary5Page,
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
    Component: Grammar5Page,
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
    Component: Reading5Page,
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
    Component: Writing5Page,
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
    Component: Games5Page,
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
    Component: Quiz5Page,
  },
];

export default function Unit5Page({ studentInformation, onBack }) {
  return (
    <Grade8UnitShell
      unitNumber={5}
      title="Our Customs and Traditions"
      icon="🏮"
      summary="Learn about family customs, celebrations, ceremonies, manners, and traditions in Viet Nam."
      activities={activities}
      studentInformation={studentInformation}
      onBack={onBack}
    />
  );
}
