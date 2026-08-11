import { Icon } from "./HomeIcons";

export default function StudentProfileCard({ studentInformation, points = 0, streak = 0, onSignOut }) {
  const fullName = String(studentInformation?.fullName || "Student").trim() || "Student";
  const studentClass = studentInformation?.studentClass || "8";

  return (
    <article className="student-profile-card" id="achievement-summary">
      <button
        type="button"
        className="student-profile-card__settings"
        onClick={onSignOut}
        title="Sign out"
        aria-label="Sign out"
      >
        <Icon name="settings" size={20} />
      </button>

      <div className="student-profile-card__main">
        <div className="student-profile-card__copy">
          <h1>
            Hello, {fullName}! <span aria-hidden="true">🌱</span>
          </h1>
          <div className="student-level-pill">
            <Icon name="star" size={15} /> Grade 8 Learner
          </div>
          <p>“Learning English opens your world!”</p>
        </div>
      </div>

      <div className="student-profile-card__stats">
        <div>
          <span className="profile-stat-icon is-green"><Icon name="calendar" size={21} /></span>
          <span><small>Class</small><strong>{studentClass}</strong></span>
        </div>
        <div>
          <span className="profile-stat-icon is-yellow"><Icon name="star" size={21} /></span>
          <span><small>Points</small><strong>{Number(points || 0).toLocaleString("en-US")}</strong></span>
        </div>
        <div>
          <span className="profile-stat-icon is-orange"><Icon name="flame" size={21} /></span>
          <span><small>Streak</small><strong>{streak} {streak === 1 ? "day" : "days"}</strong></span>
        </div>
      </div>
    </article>
  );
}
