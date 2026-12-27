import { motion } from "framer-motion";

// Glass card with a continuous gentle up/down float.
export default function FloatingCard({ children, delay = 0, duration = 5, className = "" }) {
  return (
    <motion.div
      className={`glass absolute rounded-2xl ${className}`}
      animate={{ y: [0, -12, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
