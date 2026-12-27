import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "../../data/navLinks.js";
import Logo from "./Logo.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${isActive ? "bg-gradient-brand text-white shadow" : "text-slate-200 hover:text-white"}`;

  return (
    <header className="sticky top-2 z-40 px-3 pt-2 sm:px-6">
      <div className="nav-dark mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-5 pr-2.5 sm:pl-6">
        <Link to="/" aria-label="Vexora home" onClick={() => setOpen(false)}><Logo /></Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>{l.label}</NavLink>)}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link to="/contact" className="btn-gradient !hidden !px-4 !py-2 text-sm sm:!inline-flex">
            Launch Project <ArrowUpRight size={14} />
          </Link>
          <button className="rounded-full p-2 text-white md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="nav-dark mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl p-3 md:hidden" aria-label="Mobile navigation">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="btn-gradient mt-1 justify-center text-sm">Launch Project</Link>
        </nav>
      )}
    </header>
  );
}
