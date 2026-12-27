import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Renders a router <Link> when `to` is given, otherwise a <button>.
export default function GradientButton({ to, children, arrow = true, className = "", ...rest }) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={18} />}
    </>
  );
  if (to) return <Link to={to} className={`btn-gradient ${className}`} {...rest}>{content}</Link>;
  return <button className={`btn-gradient ${className}`} {...rest}>{content}</button>;
}
