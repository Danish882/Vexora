import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  ["home", "Home"],
  ["services", "Services"],
  ["demos", "Projects"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Navbar({ page, go }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);
  const nav = (k) => {
    setOpen(false);
    go(k);
  };
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "bg-[#02030f]/80 backdrop-blur-xl border-b border-white/10" : ""}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <button onClick={() => nav("home")} className="flex items-center gap-3">
          <img
            src="/logo.jpeg"
            alt="Vexora Digital Technologies logo"
            className="h-11 w-11 rounded-lg object-cover"
          />
          <span className="hidden font-bold text-white sm:block">VEXORA</span>
        </button>
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map(([k, l]) => (
            <button
              key={k}
              onClick={() => nav(k)}
              className={`text-sm font-medium transition hover:text-white ${page === k ? "text-cyan-300" : "text-slate-400"}`}
            >
              {l}
            </button>
          ))}
          <button
            onClick={() => nav("contact")}
            className="rounded-full bg-gradient-to-r from-blue-600 to-fuchsia-600 px-5 py-2 text-sm font-semibold text-white"
          >
            Free Quote
          </button>
        </div>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="space-y-1 border-t border-white/10 bg-[#02030f] px-6 py-4 md:hidden">
          {LINKS.map(([k, l]) => (
            <button
              key={k}
              onClick={() => nav(k)}
              className="block w-full py-2 text-left text-slate-300"
            >
              {l}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
