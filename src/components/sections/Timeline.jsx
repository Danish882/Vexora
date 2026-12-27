import { timeline } from "../../data/timeline.js";

// Horizontal on desktop, stacked on mobile.
export default function Timeline() {
  return (
    <ol className="relative grid gap-6 sm:grid-cols-3">
      <span className="absolute left-[16%] right-[16%] top-[11px] hidden h-[3px] rounded bg-gradient-brand opacity-50 sm:block" />
      {timeline.map((t) => (
        <li key={t.year} className="relative flex flex-col items-center gap-3 text-center">
          <span className="bg-gradient-brand z-10 h-6 w-6 rounded-full border-4 border-white shadow" />
          <div className="glass w-full rounded-2xl px-5 py-4">
            <div className="text-2xl font-extrabold text-navy">{t.year}</div>
            <div className="text-body">{t.label}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}
