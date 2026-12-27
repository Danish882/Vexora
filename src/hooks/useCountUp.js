import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

// Counts from 0 to `target` when the element scrolls into view.
export default function useCountUp(target, decimals = 0, duration = 1.6) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, target, { duration, ease: "easeOut", onUpdate: setVal });
    return () => c.stop();
  }, [inView, target, duration]);
  return [ref, val.toFixed(decimals)];
}
