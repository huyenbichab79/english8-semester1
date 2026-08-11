export default function Semester2ActivityFrame({ unit, title, subtitle, icon, onBack, children }) {
  return (
    <main className="semester2-activity-page min-h-screen px-4 py-6 text-[#3D342F] sm:px-6 lg:px-10" style={{ backgroundColor: "#FFF7F0" }}>
      <section className="mx-auto max-w-6xl">
        <header className="overflow-hidden rounded-[30px] border-2 bg-white shadow-[0_16px_38px_rgba(107,58,31,0.10)]" style={{ borderColor: unit.palette.border }}>
          <div className="h-2" style={{ background: `linear-gradient(90deg, ${unit.palette.dark}, ${unit.palette.accent})` }} />
          <div className="p-5 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={onBack} className="w-fit rounded-2xl border-2 bg-white px-5 py-3 font-black shadow-sm transition hover:-translate-y-0.5" style={{ borderColor: unit.palette.accent, color: unit.palette.dark }}>
                ← Back to Unit {unit.number}
              </button>
              <span className="w-fit rounded-full px-4 py-2 text-sm font-black" style={{ backgroundColor: unit.palette.soft, color: unit.palette.dark }}>
                Unit {unit.number} · {unit.title}
              </span>
            </div>
            <div className="mt-6 flex items-start gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl" style={{ backgroundColor: unit.palette.soft }}>{icon}</div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em]" style={{ color: unit.palette.dark }}>English 8 · Semester II</p>
                <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] sm:text-5xl">{title}</h1>
                <p className="mt-3 max-w-3xl font-medium leading-7 text-[#74675F]">{subtitle}</p>
              </div>
            </div>
          </div>
        </header>
        <div className="mt-6">{children}</div>
      </section>
    </main>
  );
}

export function ResultPanel({ submitted, correct, total, status, accent, soft, dark, onReset }) {
  if (!submitted) return null;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  return (
    <section className="mt-6 rounded-[24px] border bg-white p-6 text-center shadow-sm" style={{ borderColor: accent }}>
      <p className="text-xs font-black uppercase tracking-[0.16em]" style={{ color: dark }}>Your result</p>
      <p className="mt-2 text-5xl font-black" style={{ color: dark }}>{correct}/{total}</p>
      <p className="mt-2 text-lg font-black text-[#655A54]">{percent}%</p>
      <div className="mx-auto mt-4 h-3 max-w-md overflow-hidden rounded-full" style={{ backgroundColor: soft }}>
        <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: accent }} />
      </div>
      {status === "saving" && <p className="mt-3 font-bold text-[#71645D]">Saving progress...</p>}
      {status === "saved" && <p className="mt-3 font-bold text-emerald-700">✓ Progress saved.</p>}
      {status === "error" && <p className="mt-3 font-bold text-rose-700">The score is complete, but progress could not be saved.</p>}
      {onReset && <button type="button" onClick={onReset} className="mt-5 rounded-2xl px-6 py-3 font-black text-white" style={{ backgroundColor: dark }}>Try Again</button>}
    </section>
  );
}

export function ChoiceButton({ selected, correct, submitted, onClick, children, accent }) {
  let style = selected ? { borderColor: accent, backgroundColor: `${accent}16`, color: "#3D342F" } : {};
  if (submitted && correct) style = { borderColor: "#2E9E61", backgroundColor: "#EAF8F0", color: "#176A3D" };
  if (submitted && selected && !correct) style = { borderColor: "#D75B66", backgroundColor: "#FFF0F2", color: "#9F3040" };
  return (
    <button type="button" onClick={onClick} disabled={submitted} className="exercise-choice w-full rounded-2xl border-2 border-[#E4DAD3] bg-white px-4 py-3.5 text-left text-[17px] font-bold leading-7 transition hover:-translate-y-0.5 disabled:cursor-default" style={style}>
      {children}
    </button>
  );
}
