export default function NaturalVoiceBar({
  speech,
  compact = false,
  onPlayAll,
  playAllLabel = "Play All",
}) {
  if (!speech.supported) {
    return (
      <div className="rounded-2xl border border-[#D8E2DC] bg-white p-4 font-semibold text-[#6C7E77]">
        Audio is not supported by this browser.
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-3 rounded-2xl border border-[#D8E2DC] bg-white ${compact ? "p-3" : "p-4"} shadow-sm lg:flex-row lg:items-end lg:justify-between`}>
      <label className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-xs font-black uppercase tracking-[0.14em] text-[#667A72]">
          Natural English voice
        </span>
        <select
          value={speech.selectedVoiceName}
          onChange={(event) => {
            speech.stop();
            speech.setSelectedVoiceName(event.target.value);
          }}
          className="min-w-0 rounded-xl border border-[#C9D6CF] bg-[#FBFCFA] px-3 py-2.5 text-sm font-bold text-[#344A43] outline-none"
        >
          {speech.englishVoices.length === 0 && (
            <option value="">Default English voice</option>
          )}
          {speech.englishVoices.map((voice) => (
            <option key={`${voice.name}-${voice.lang}`} value={voice.name}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-wrap gap-2">
        {onPlayAll && (
          <button
            type="button"
            onClick={onPlayAll}
            className="rounded-xl bg-[#456D60] px-4 py-2.5 font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#36594E]"
          >
            ▶ {playAllLabel}
          </button>
        )}
        <button
          type="button"
          onClick={speech.pauseResume}
          disabled={speech.speakingKey === null}
          className="rounded-xl border border-[#C9D6CF] bg-white px-4 py-2.5 font-black text-[#526B62] disabled:opacity-40"
        >
          {speech.isPaused ? "▶ Resume" : "⏸ Pause"}
        </button>
        <button
          type="button"
          onClick={speech.stop}
          disabled={speech.speakingKey === null}
          className="rounded-xl border border-[#C9D6CF] bg-[#F6F8F5] px-4 py-2.5 font-black text-[#526B62] disabled:opacity-40"
        >
          ⏹ Stop
        </button>
      </div>
    </div>
  );
}
