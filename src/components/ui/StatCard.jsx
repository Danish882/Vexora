import useCountUp from "../../hooks/useCountUp.js";

// Number (counts up on scroll) or plain text, with a label.
export default function StatCard({ value, suffix = "", decimals = 0, text, label }) {
  const [ref, display] = useCountUp(value ?? 0, decimals);
  return (
    <div className="glass rounded-2xl px-5 py-5 text-center">
      <div ref={ref} className="text-gradient text-3xl font-extrabold">{text ?? `${display}${suffix}`}</div>
      <div className="mt-1 text-sm text-body">{label}</div>
    </div>
  );
}
