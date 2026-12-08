import { useState, useEffect, useRef } from "react";

export default function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      let i = 0;
      const t = setInterval(() => { i += to / 50; if (i >= to) { setN(to); clearInterval(t); } else setN(Math.floor(i)); }, 30);
      o.disconnect();
    });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}
