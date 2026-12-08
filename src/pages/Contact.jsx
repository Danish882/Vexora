import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Reveal from "../components/Reveal";
import { Head } from "../components/ui";
import { SERVICES, EMAIL, PHONE } from "../data/content";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", email: "", service: SERVICES[0].title, msg: "" });
  const submit = (e) => {
    e.preventDefault();
    // TODO: connect to Formspree / EmailJS / your backend
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("New inquiry: " + f.service)}&body=${encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\n\n${f.msg}`)}`;
    setSent(true);
  };
  const inp = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30";
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Head eyebrow="Contact" title="Let's Build Something Great" sub="We reply within 24 hours." />
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="space-y-5 md:col-span-2">
          {[[Mail, EMAIL], [Phone, PHONE], [MapPin, "United States (Remote-first)"], [Clock, "Mon–Fri, 9AM–6PM EST"]].map(([I, t]) => (
            <div key={t} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-200"><I className="text-cyan-400" />{t}</div>
          ))}
        </Reveal>
        <Reveal delay={150} className="md:col-span-3">
          <form onSubmit={submit} className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-8">
            <input required className={inp} placeholder="Your Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <input required type="email" className={inp} placeholder="Email Address" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
            <select className={inp} value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>
              {SERVICES.map((s) => <option key={s.id} className="bg-slate-900">{s.title}</option>)}
            </select>
            <textarea required rows={5} className={inp} placeholder="Tell us about your project..." value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
            <button className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-fuchsia-600 py-3.5 font-semibold text-white transition hover:opacity-90">{sent ? "Thank you! We'll be in touch ✓" : "Send Message"}</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
