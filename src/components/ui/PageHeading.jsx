import { motion } from "framer-motion";

// Main page title. lines: [{ t, g? }] or [{ parts: [{t, g}] }].
export default function PageHeading({ lines }) {
  return (
    <h1 className="text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-navy sm:text-5xl">
      {lines.map((line, i) => {
        const parts = line.parts ?? [line];
        return (
          <motion.span key={i} className="block" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 * i + 0.05, duration: 0.45 }}>
            {parts.map((p, j) => (
              <span key={j} className={p.g ? "text-gradient" : ""}>{p.t}{j < parts.length - 1 ? " " : ""}</span>
            ))}
          </motion.span>
        );
      })}
    </h1>
  );
}
