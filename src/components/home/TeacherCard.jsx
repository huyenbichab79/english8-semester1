import { Icon } from "./HomeIcons";
import { TeacherIllustration } from "./HomeIllustrations";

export default function TeacherCard({ onTeacherAccess }) {
  return (
    <article className="teacher-card">
      <div className="teacher-card__content">
        <span className="teacher-card__eyebrow">👩‍🏫 &nbsp;For Teachers</span>
        <p>View class progress, assign activities and give feedback easily.</p>
        <button type="button" onClick={onTeacherAccess}>
          Go to Teacher Sign-in <Icon name="chevronRight" size={18} />
        </button>
      </div>
      <TeacherIllustration className="teacher-card__illustration" />
    </article>
  );
}
