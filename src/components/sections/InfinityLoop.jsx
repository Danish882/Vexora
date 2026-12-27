import { motion } from "framer-motion";

// Hero graphic: the Vexora infinity logo as a transparent PNG (no dark backdrop),
// floating gently over a soft brand-coloured glow.
export default function InfinityLoop({ className = "" }) {
  return (
    <div className={className}>
      {/* soft glow behind the logo */}
      <motion.div
        aria-hidden="true"
        className="bg-gradient-brand absolute left-1/2 top-1/2 h-[46%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
        animate={{ opacity: [0.22, 0.38, 0.22], scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/images/logo-hero.png"
        alt="Vexora infinity logo"
        className="relative z-[1] h-auto w-[88%] max-w-none select-none drop-shadow-[0_18px_30px_rgba(110,90,240,0.35)]"
        draggable="false"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 0.8, ease: "easeOut" },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
      />
    </div>
  );
}
