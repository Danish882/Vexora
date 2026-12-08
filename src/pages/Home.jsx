import { ArrowRight, Star } from "lucide-react";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import { Grad, Btn, Head } from "../components/ui";
import { SERVICES, REVIEWS } from "../data/content";

export default function Home({ go }) {
  return (
    <>
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-6 text-center">
        <div className="float absolute -left-20 top-20 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="float absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-fuchsia-600/30 blur-3xl" style={{ animationDelay: "-6s" }} />
        <div className="relative max-w-4xl">
          <Reveal>
            <span className="mb-6 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm text-cyan-300">🇺🇸 Trusted by growing brands across the USA</span>
            <h1 className="text-4xl font-extrabold leading-tight text-white md:text-7xl">
              We Build Brands That <Grad>Dominate Digital</Grad>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              Design, video, social, SEO, marketing and web development — one premium team engineered to grow your revenue.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Btn onClick={() => go("contact")}>Get a Free Strategy Call <ArrowRight size={18} className="transition group-hover:translate-x-1" /></Btn>
              <Btn ghost onClick={() => go("demos")}>View Our Work</Btn>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-16 md:grid-cols-4">
        {[[250, "+", "Projects Delivered"], [120, "+", "Happy US Clients"], [98, "%", "Client Satisfaction"], [7, "", "Core Services"]].map(([n, s, l], i) => (
          <Reveal key={l} delay={i * 100} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
            <div className="text-4xl font-extrabold text-white"><Counter to={n} suffix={s} /></div>
            <div className="mt-1 text-sm text-slate-400">{l}</div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Head eyebrow="What We Do" title="Everything Your Brand Needs to Grow" />
        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 80}>
              <button onClick={() => go("services")} className="group h-full w-full rounded-2xl border border-white/10 bg-white/5 p-7 text-left transition duration-300 hover:-translate-y-2 hover:border-fuchsia-500/50 hover:bg-white/10">
                <s.icon className="mb-5 text-cyan-400 transition group-hover:scale-125 group-hover:text-fuchsia-400" size={36} />
                <h3 className="mb-2 text-xl font-bold text-white">{s.title}</h3>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Head eyebrow="Our Process" title="Simple. Transparent. Results-Driven." />
        <div className="grid gap-6 md:grid-cols-4">
          {["Discover", "Strategize", "Create", "Grow"].map((s, i) => (
            <Reveal key={s} delay={i * 120} className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6">
              <div className="mb-3 text-5xl font-black text-white/10">0{i + 1}</div>
              <h3 className="text-lg font-bold text-white">{s}</h3>
              <p className="mt-1 text-sm text-slate-400">{["We learn your goals, audience and market.", "A custom roadmap with clear KPIs.", "Our experts design and build.", "Launch, measure and scale results."][i]}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Head eyebrow="Testimonials" title="Loved by US Businesses" />
        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.n} delay={i * 100} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 flex gap-1 text-yellow-400">{[...Array(5)].map((_, k) => <Star key={k} size={16} fill="currentColor" />)}</div>
              <p className="text-slate-300">“{r.t}”</p>
              <p className="mt-4 font-semibold text-white">{r.n}</p>
              <p className="text-xs text-slate-500">{r.r}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="mx-auto my-16 max-w-5xl px-6">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-fuchsia-700 p-10 text-center md:p-16">
          <h2 className="text-3xl font-extrabold text-white md:text-5xl">Ready to Scale Your Business?</h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100">Book a free 30-minute strategy call. No obligation.</p>
          <div className="mt-8"><Btn onClick={() => go("contact")}>Book Free Call <ArrowRight size={18} /></Btn></div>
        </div>
      </Reveal>
    </>
  );
}
