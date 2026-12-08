import Reveal from "../components/Reveal";
import { Grad, Head } from "../components/ui";
import { BRAND } from "../data/content";

export default function About() {
  const vals = [["Innovation", "We use the latest tools and trends to keep you ahead."], ["Transparency", "Clear pricing, clear reports, no hidden fees."], ["Results", "Every action is tied to measurable business growth."], ["Partnership", "We work as an extension of your team."]];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Head eyebrow="About Us" title={<>The Team Behind <Grad>Vexora</Grad></>} />
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-slate-300">{BRAND} is a full-service digital agency helping US startups and established businesses grow online. From brand identity to high-converting websites and performance marketing, we combine creativity with data to deliver real results.</p>
          <p className="mt-4 text-slate-400">Our mission is simple: give every business access to premium digital talent at honest prices, with the speed and communication you expect from a top-tier agency.</p>
        </Reveal>
        <Reveal delay={150} className="relative mx-auto h-72 w-72">
          <div className="absolute inset-0 rounded-full border border-cyan-400/40" style={{ animation: "spinSlow 20s linear infinite" }} />
          <div className="absolute inset-6 rounded-full border border-fuchsia-500/40" style={{ animation: "spinSlow 14s linear infinite reverse" }} />
          <div className="absolute inset-0 flex items-center justify-center text-7xl font-black"><Grad>∞</Grad></div>
        </Reveal>
      </div>
      <div className="mt-20 grid gap-6 md:grid-cols-4">
        {vals.map(([t, d], i) => (
          <Reveal key={t} delay={i * 100} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-2 hover:border-cyan-400/50">
            <h3 className="mb-2 text-lg font-bold text-white">{t}</h3>
            <p className="text-sm text-slate-400">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
