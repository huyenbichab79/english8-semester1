import { useMemo, useState } from "react";

import NaturalVoiceBar from "../components/NaturalVoiceBar";
import useNaturalSpeech from "../hooks/useNaturalSpeech";

function normaliseItems(items) {
  return (items || [])
    .map((item, index) => ({
      label: item?.label || `Audio ${index + 1}`,
      text: typeof item?.text === "string" ? item.text : "",
    }))
    .filter((item) => item.text.trim());
}

export default function Grade8AudioPanel({
  title = "Reading Audio",
  subtitle = "Choose a natural English voice and listen at a comfortable speed.",
  items = [],
}) {
  const speech = useNaturalSpeech();
  const audioItems = useMemo(() => normaliseItems(items), [items]);
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);

  const selectedItem = audioItems[selectedItemIndex] || audioItems[0];

  return (
    <section className="mx-auto mb-6 max-w-6xl rounded-[28px] border border-[#D6E1DA] bg-[#FAFBF8] p-5 shadow-[0_12px_28px_rgba(62,93,90,0.08)] sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[#A26E4D]">
            Audio support
          </p>
          <h2 className="mt-1 text-2xl font-black text-[#3E5D5A]">{title}</h2>
          <p className="mt-2 max-w-2xl font-medium leading-7 text-[#657772]">{subtitle}</p>
        </div>

        <label className="flex min-w-0 flex-col gap-2 lg:w-[320px]">
          <span className="text-xs font-black uppercase tracking-[0.12em] text-[#687A75]">
            Passage / item
          </span>
          <select
            value={selectedItemIndex}
            onChange={(event) => {
              speech.stop();
              setSelectedItemIndex(Number(event.target.value));
            }}
            className="min-w-0 rounded-xl border border-[#C9D5CE] bg-white px-3 py-2.5 text-sm font-bold text-[#314642] outline-none"
          >
            {audioItems.map((item, index) => (
              <option key={`${item.label}-${index}`} value={index}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4">
        <NaturalVoiceBar
          speech={speech}
          compact
          onPlayAll={
            audioItems.length > 1
              ? () => speech.speakSequence(audioItems.map((item) => item.text), "reading-all", 0.82)
              : undefined
          }
          playAllLabel="Play All"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => speech.speak(selectedItem?.text, "reading-selected", 0.82)}
          disabled={!selectedItem}
          className="rounded-xl bg-[#456D60] px-5 py-3 font-black text-white shadow-sm disabled:opacity-40"
        >
          {speech.speakingKey === "reading-selected" ? "🔊 Playing" : "▶ Play Selected"}
        </button>
        <button
          type="button"
          onClick={() => speech.speak(selectedItem?.text, "reading-again", 0.82)}
          disabled={!selectedItem}
          className="rounded-xl border border-[#C9D5CE] bg-white px-5 py-3 font-black text-[#526B62] disabled:opacity-40"
        >
          🔁 Listen Again
        </button>
      </div>
    </section>
  );
}
