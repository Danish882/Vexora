import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import Logo from "./Logo.jsx";
import { navLinks } from "../../data/navLinks.js";
import { siteConfig } from "../../data/siteConfig.js";

export default function Footer() {
  const c = siteConfig.contact;
  return (
    <footer className="footer-dark mt-8 rounded-t-[32px]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-5 max-w-xs text-sm text-slate-400">{siteConfig.tagline}</p>
        </div>

        <div>
          <h2 className="mb-4 font-bold text-white">Quick Links</h2>
          <ul className="grid gap-2 text-sm text-slate-300">
            {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-brand-purple">{l.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-bold text-white">Contact</h2>
          <ul className="grid gap-3 text-sm text-slate-300">
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0" /><span>{c.emails.map((m) => <a key={m} href={`https://mail.google.com/mail/?view=cm&fs=1&to=${m}`} target="_blank" rel="noopener noreferrer" className="block hover:text-brand-purple">{m}</a>)}</span></li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0" /><a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="hover:text-brand-purple">{c.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {siteConfig.name} {siteConfig.subtitle}. All rights reserved.
      </div>
    </footer>
  );
}
