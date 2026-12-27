import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { serviceIcons } from "../sections/ServiceIllustration.jsx";

// Compact animated service pill used around the hero logo.
export default function ServiceChip({ service, index = 0, className = "" }) {
  const Icon = serviceIcons[service.icon];
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.5 + index * 0.15, duration: 0.6, ease: "easeOut" }}
    >
      {/* continuous float lives on an inner wrapper so it doesn't fight the entrance */}
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.6 + index * 0.6, delay: index * 0.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Link
          to={`/services#${service.id}`}
          className="glass group flex items-center gap-3 rounded-2xl bg-white/80 py-2.5 pl-2.5 pr-4 transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(120,100,220,0.35)]"
        >
          <span className="bg-gradient-brand flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-md">
            <Icon size={18} strokeWidth={2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[10px] font-bold tracking-widest text-muted">{service.number}</span>
            <span className="block text-xs font-extrabold text-navy sm:text-sm">{service.title}</span>
          </span>
          <ArrowUpRight size={15} className="text-brand-purple opacity-0 transition group-hover:opacity-100" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
