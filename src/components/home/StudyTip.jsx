import { Icon } from "./HomeIcons";

export default function StudyTip() {
  return (
    <footer className="study-tip">
      <span className="study-tip__icon"><Icon name="lightbulb" size={21} /></span>
      <strong>Study Tip</strong>
      <i />
      <p>Study a little every day and practise regularly. You will see progress!</p>
      <span className="study-tip__heart" aria-hidden="true">♥</span>
    </footer>
  );
}
