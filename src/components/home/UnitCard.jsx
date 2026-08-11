const UNIT_COLORS = {
  1: { accent: "#3B82F6", dark: "#1D4ED8", soft: "#EFF6FF", pale: "#DBEAFE" },
  2: { accent: "#22C55E", dark: "#15803D", soft: "#F0FDF4", pale: "#DCFCE7" },
  3: { accent: "#F97316", dark: "#C2410C", soft: "#FFF7ED", pale: "#FFEDD5" },
  4: { accent: "#8B5CF6", dark: "#6D28D9", soft: "#F5F3FF", pale: "#EDE9FE" },
  5: { accent: "#EC4899", dark: "#BE185D", soft: "#FDF2F8", pale: "#FCE7F3" },
  6: { accent: "#14B8A6", dark: "#0F766E", soft: "#F0FDFA", pale: "#CCFBF1" },
};

export default function UnitCard({ item, progress, onOpen, locked = false }) {
  const number = Number(item.id?.replace(/\D/g, "")) || 1;
  const theme = UNIT_COLORS[number] || UNIT_COLORS[1];
  const isLocked = locked || item.locked;

  return (
    <article className={`unit-card ${isLocked ? "unit-card--locked" : ""}`} style={{ "--card-accent": theme.accent, "--card-dark": theme.dark, "--card-soft": theme.soft, "--card-pale": theme.pale }}>
      <div className="unit-card__header">
        <span className="unit-number-pill">Unit {number}</span>
        {isLocked && <span className="unit-progress-pill">🔒 Locked</span>}
      </div>
      <div className="unit-card__body">
        <div className="unit-card__copy">
          <h3 className="unit-card__title">{item.title}</h3>
          <p className="unit-card__subtitle">Learn, practise and master the skills in this unit.</p>
          <div className="unit-card__progressline"><span>Progress: {progress.percent}%</span><div><i style={{ width: `${progress.percent}%` }} /></div></div>
          <button type="button" disabled={isLocked} className="unit-card__button" onClick={() => !isLocked && onOpen?.()}>
            <strong>{isLocked ? "LOCKED" : progress.percent > 0 ? "CONTINUE UNIT" : "ENTER UNIT"}</strong>{!isLocked && <span>→</span>}
          </button>
        </div>
        <div className="unit-card__illustration-frame">
          <img className="unit-card__illustration" src={`/images/home/units/unit-${number}.webp`} alt={`Unit ${number}: ${item.title}`} />
        </div>
      </div>
    </article>
  );
}
