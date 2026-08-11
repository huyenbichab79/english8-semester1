import Grade8UnitShell from "./Grade8UnitShell";
import Vocabulary3Page from "./Vocabulary3Page";
import Grammar3Page from "./Grammar3Page";
import Reading3Page from "./Reading3Page";
import Writing3Page from "./Writing3Page";
import Games3Page from "./Games3Page";
import Quiz3Page from "./Quiz3Page";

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
    Component: Vocabulary3Page,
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
    Component: Grammar3Page,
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
    Component: Reading3Page,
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
    Component: Writing3Page,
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
    Component: Games3Page,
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
    Component: Quiz3Page,
  },
];

export default function Unit3Page({ studentInformation, onBack }) {
  return (
    <Grade8UnitShell
      unitNumber={3}
      title="Teenagers"
      icon="🧑‍🤝‍🧑"
      summary="Explore teenage interests, school life, social media, pressure, teamwork, and healthy choices."
      activities={activities}
      studentInformation={studentInformation}
      onBack={onBack}
    />
  );
}
