import { useState } from "react";

import {
  markActivityStarted,
  saveActivityProgress,
} from "../services/progressService";
import "../styles/unit-shell.css";

const UNIT_PALETTES = {
  1: { accent: "#3B82F6", dark: "#1D4ED8", soft: "#EFF6FF", pale: "#DBEAFE" },
  2: { accent: "#22C55E", dark: "#15803D", soft: "#F0FDF4", pale: "#DCFCE7" },
  3: { accent: "#F97316", dark: "#C2410C", soft: "#FFF7ED", pale: "#FFEDD5" },
  4: { accent: "#8B5CF6", dark: "#6D28D9", soft: "#F5F3FF", pale: "#EDE9FE" },
  5: { accent: "#EC4899", dark: "#BE185D", soft: "#FDF2F8", pale: "#FCE7F3" },
  6: { accent: "#14B8A6", dark: "#0F766E", soft: "#F0FDFA", pale: "#CCFBF1" },
};

export default function Grade8UnitShell({
  unitNumber,
  title,
  icon,
  summary,
  activities,
  studentInformation,
  onBack,
}) {
  const palette = UNIT_PALETTES[unitNumber] || UNIT_PALETTES[1];
  const unitIllustration = `/images/home/units/unit-${unitNumber}.webp`;
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeActivityId, setActiveActivityId] = useState(null);

  const selectedActivity = activities.find((activity) => activity.id === activeTab);
  const activeActivity = activities.find((activity) => activity.id === activeActivityId);

  const startActivity = async (activity) => {
    setActiveActivityId(activity.id);
    try {
      await markActivityStarted({
        unitId: `unit${unitNumber}`,
        activityId: activity.id,
        activityType: activity.activityType || activity.id,
        activityName: activity.title,
      });
    } catch (error) {
      console.error("Unable to record activity start:", error);
    }
  };

  const saveScoredCompletion = async (payload = {}) => {
    const current = activeActivity || selectedActivity;
    if (!current) return null;
    const result = await saveActivityProgress({
      unitId: `unit${unitNumber}`,
      activityId: payload.activityId || current.id,
      activityType: payload.activityType || current.activityType || current.id,
      activityName: current.title,
      correctAnswers: payload.correctAnswers,
      totalQuestions: payload.totalQuestions,
    });
    if (unitNumber === 1) {
      localStorage.setItem("english8_unit1_completed", "true");
    }
    if (unitNumber === 2) {
      localStorage.setItem("english8_unit2_completed", "true");
    }
    return result;
  };

  const tabs = [
    { id: "dashboard", icon: "▦", label: "Dashboard" },
    ...activities.map((activity) => ({
      id: activity.id,
      icon: activity.icon,
      label: activity.shortLabel || activity.title,
    })),
  ];

  const renderRightPane = () => {
    if (activeActivity?.Component) {
      const ActivityComponent = activeActivity.Component;
      return (
        <div className="unit-themed-activity">
          <ActivityComponent
            onBack={() => setActiveActivityId(null)}
            onComplete={saveScoredCompletion}
          />
        </div>
      );
    }

    if (selectedActivity) {
      return (
        <section className="unit-activity-preview">
          <div className="unit-activity-preview__icon">{selectedActivity.icon}</div>
          <p className="unit-kicker">Activity {selectedActivity.number}</p>
          <h2>{selectedActivity.title}</h2>
          <p className="unit-activity-preview__description">{selectedActivity.description}</p>
          <span className="unit-activity-preview__detail">{selectedActivity.detail}</span>
          <button type="button" onClick={() => startActivity(selectedActivity)}>
            Start {selectedActivity.shortLabel || selectedActivity.title} →
          </button>
        </section>
      );
    }

    return (
      <section className="unit-dashboard-panel">
        <div className="unit-dashboard-panel__heading">
          <div>
            <p className="unit-kicker">Unit {unitNumber} Dashboard</p>
            <h2>Welcome, {studentInformation?.fullName || "Student"}!</h2>
            <p>Choose a learning section from the menu on the left.</p>
          </div>
          <span className="unit-dashboard-panel__badge">{activities.length}/6 activities</span>
        </div>

        <div className="unit-dashboard-stats">
          <article><span>📘</span><strong>{activities.length}</strong><small>Learning sections</small></article>
          <article><span>🎯</span><strong>6</strong><small>Skill goals</small></article>
          <article><span>🏅</span><strong>100%</strong><small>Target mastery</small></article>
        </div>

        <div className="unit-dashboard-grid">
          <article className="unit-dashboard-about">
            <div>
              <p className="unit-kicker">About this unit</p>
              <h3>{title}</h3>
              <p>{summary}</p>
            </div>
            <img src={unitIllustration} alt="" />
          </article>
          <article className="unit-dashboard-skills">
            <p className="unit-kicker">Learning route</p>
            {activities.slice(0, 4).map((activity, index) => (
              <div key={activity.id} className="unit-skill-row">
                <span>{activity.icon} {activity.shortLabel || activity.title}</span>
                <div>{[0,1,2,3].map((dot) => <i key={dot} className={dot <= index % 3 ? "is-on" : ""} />)}</div>
              </div>
            ))}
          </article>
        </div>
      </section>
    );
  };

  return (
    <main
      className="semester1-unit-page"
      style={{
        "--unit-accent": palette.accent,
        "--unit-dark": palette.dark,
        "--unit-soft": palette.soft,
        "--unit-pale": palette.pale,
      }}
    >
      <header className="unit-topbar">
        <button type="button" onClick={onBack} className="unit-back-button">← Home</button>
        <div className="unit-topbar__brand">📘 <strong>ENGLISH 8</strong><span>Global Success · Semester I</span></div>
        <div className="unit-topbar__student">👩‍🎓 {studentInformation?.fullName || "Student"}</div>
      </header>

      <section className="unit-hero">
        <div className="unit-hero__copy">
          <span>Unit {unitNumber}</span>
          <h1>{title}</h1>
          <p>{summary}</p>
          <div className="unit-hero__progress"><b>Overall Progress</b><div><i /></div><strong>0%</strong></div>
        </div>
        <div className="unit-hero__image-wrap">
          <img src={unitIllustration} alt={`Unit ${unitNumber}: ${title}`} />
        </div>
        <aside className="unit-hero__achievement">
          <span>🏆</span><div><small>Unit Achievement</small><strong>0/{activities.length}</strong><p>Activities completed</p></div>
        </aside>
      </section>

      <section className="unit-workspace">
        <aside className="unit-sidebar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={activeTab === tab.id ? "is-active" : ""}
              onClick={() => { setActiveTab(tab.id); setActiveActivityId(null); }}
            >
              <span>{tab.icon}</span>{tab.label}
            </button>
          ))}
          <div className="unit-sidebar__encourage">⭐<strong>Keep it up!</strong><small>You’re doing great!</small></div>
        </aside>
        <div className="unit-content-pane">{renderRightPane()}</div>
      </section>
    </main>
  );
}
