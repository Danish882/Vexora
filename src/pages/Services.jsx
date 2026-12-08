import { Check, ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import { Head } from "../components/ui";
import { SERVICES } from "../data/content";

export default function Services({ go }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Head eyebrow="Services" title="Premium Digital Services" sub="Transparent starting prices in USD. Custom packages available." />
      <div className="grid gap-8 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={(i % 2) * 120}>
            <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50">
              <div className="flex items-start justify-between">
                <s.icon size={40} className="text-fuchsia-400" />
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-300">From {s.price}</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-slate-400">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm text-slate-300"><Check size={16} className="text-emerald-400" />{p}</li>)}
              </ul>
              <button onClick={() => go("contact")} className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-300 hover:text-white">Get a Quote <ArrowRight size={16} /></button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
