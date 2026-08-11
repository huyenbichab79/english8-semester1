import Grade8UnitShell from "./Grade8UnitShell";
import Vocabulary1Page from "./Vocabulary1Page";
import Grammar1Page from "./Grammar1Page";
import Reading1Page from "./Reading1Page";
import Writing1Page from "./Writing1Page";
import Games1Page from "./Games1Page";
import Quiz1Page from "./Quiz1Page";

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
    Component: Vocabulary1Page,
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
    Component: Grammar1Page,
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
    Component: Reading1Page,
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
    Component: Writing1Page,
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
    Component: Games1Page,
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
    Component: Quiz1Page,
  },
];

export default function Unit1Page({ studentInformation, onBack }) {
  return (
    <Grade8UnitShell
      unitNumber={1}
      title="Leisure Activities"
      icon="🎧"
      summary="Explore free-time activities, preferences, online leisure, crafts, and ways to enjoy time responsibly."
      activities={activities}
      studentInformation={studentInformation}
      onBack={onBack}
    />
  );
}
