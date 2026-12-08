import Reveal from "./Reveal";

export const Grad = ({ children }) => (
  <span className="bg-gradient-to-r from-cyan-300 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent shine">{children}</span>
);

export const Btn = ({ onClick, children, ghost }) => (
  <button onClick={onClick} className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-1 ${ghost ? "border border-white/20 text-white hover:bg-white/10" : "bg-gradient-to-r from-blue-600 to-fuchsia-600 text-white shadow-lg shadow-blue-600/30 hover:shadow-fuchsia-600/40 ring"}`}>
    {children}
  </button>
);

export const Head = ({ eyebrow, title, sub }) => (
  <Reveal className="mx-auto mb-14 max-w-2xl text-center">
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">{eyebrow}</p>
    <h2 className="text-3xl font-extrabold text-white md:text-5xl">{title}</h2>
    {sub && <p className="mt-4 text-slate-400">{sub}</p>}
  </Reveal>
);
