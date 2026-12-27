import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Smartphone, TrendingUp, PenTool } from "lucide-react";

export const serviceIcons = { globe: Globe, smartphone: Smartphone, trending: TrendingUp, pen: PenTool };

// Shows service.image if the file exists, otherwise an animated glowing icon tile.
export default function ServiceIllustration({ service, className = "" }) {
  const [failed, setFailed] = useState(false);
  const Icon = serviceIcons[service.icon] ?? Globe;
  if (service.image && !failed)
    return <img src={service.image} alt="" className={className} onError={() => setFailed(true)} />;
  return (
    <div className={`relative h-14 w-14 ${className}`} aria-hidden="true">
      <motion.div
        className="bg-gradient-brand absolute inset-0 rounded-2xl blur-xl"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="bg-gradient-brand relative flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
      >
        <Icon size={26} strokeWidth={1.8} />
      </motion.div>
    </div>
  );
}
