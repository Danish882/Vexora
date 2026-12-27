import { motion } from "framer-motion";

// Dots connected by a gradient line that fills step by step up to `active` (0-based).
export default function ProcessSteps({ steps, active = 0 }) {
  const n = steps.length;
  const pct = n > 1 ? (active / (n - 1)) * 100 : 0;
  return (
    <ol className="relative grid w-full" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
      <span className="absolute top-[11px] h-[3px] rounded bg-slate-300/60" style={{ left: `${50 / n}%`, right: `${50 / n}%` }} />
      <span className="absolute top-[11px] h-[3px]" style={{ left: `${50 / n}%`, right: `${50 / n}%` }}>
        <motion.span className="bg-gradient-brand block h-full rounded"
          initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }}
          transition={{ duration: 0.4 * Math.max(active, 1), ease: "easeInOut" }} />
      </span>
      {steps.map((s, i) => (
        <li key={s} className="relative z-10 flex flex-col items-center gap-3">
          <motion.span className={`h-6 w-6 rounded-full border-4 border-white shadow ${i <= active ? "bg-gradient-brand" : "bg-slate-300"}`}
            initial={{ scale: 0.6 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.35 }} />
          <span className={`text-center text-[11px] font-medium sm:text-sm ${i <= active ? "text-navy" : "text-muted"}`}>{s}</span>
        </li>
      ))}
    </ol>
  );
}
