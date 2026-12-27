import { Gem, Network, Hexagon } from "lucide-react";
import PageTransition from "../components/layout/PageTransition.jsx";
import Section from "../components/ui/Section.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import GlassCard from "../components/ui/GlassCard.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import CTASection from "../components/ui/CTASection.jsx";
import Timeline from "../components/sections/Timeline.jsx";
import { siteConfig } from "../data/siteConfig.js";

const icons = { gem: Gem, network: Network, hexagon: Hexagon };

// Glass sphere with glowing orbit rings (SVG, no image needed)
function Sphere() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Glass sphere">
      <defs>
        <linearGradient id="sg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#6fc3ff" /><stop offset="1" stopColor="#b273ff" /></linearGradient>
        <radialGradient id="sf" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#b9b6ff" stopOpacity=".15" /></radialGradient>
        <filter id="sb"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <circle cx="200" cy="200" r="150" fill="url(#sf)" stroke="url(#sg)" strokeOpacity=".5" strokeWidth="2" />
      <g className="spin-slow" fill="none" stroke="url(#sg)" strokeWidth="9" strokeOpacity=".55">
        <ellipse cx="200" cy="200" rx="150" ry="55" transform="rotate(30 200 200)" />
        <ellipse cx="200" cy="200" rx="150" ry="55" transform="rotate(90 200 200)" />
        <ellipse cx="200" cy="200" rx="150" ry="55" transform="rotate(150 200 200)" />
      </g>
      <g className="spin-slow-rev" fill="none">
        <ellipse cx="200" cy="200" rx="185" ry="62" transform="rotate(-12 200 200)" stroke="#5fe3ff" strokeWidth="9" strokeOpacity=".5" filter="url(#sb)" />
        <ellipse cx="200" cy="200" rx="185" ry="62" transform="rotate(-12 200 200)" stroke="#8fefff" strokeWidth="3" />
        <ellipse cx="200" cy="200" rx="170" ry="52" transform="rotate(16 200 200)" stroke="#d08bff" strokeWidth="9" strokeOpacity=".4" filter="url(#sb)" />
        <ellipse cx="200" cy="200" rx="170" ry="52" transform="rotate(16 200 200)" stroke="#dba5ff" strokeWidth="3" />
      </g>
    </svg>
  );
}

export default function About() {
  const a = siteConfig.about;
  return (
    <PageTransition>
      {/* 1. Intro */}
      <Section className="lg:!py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-3 text-sm tracking-widest text-muted">{a.label}</p>
            <PageHeading lines={[{ parts: [{ t: "ABOUT" }, { t: siteConfig.name.toUpperCase(), g: true }] }]} />
            <p className="mt-5 max-w-xl text-body">{a.paragraph}</p>
          </div>
          <div className="mx-auto aspect-square w-full max-w-[300px]"><Sphere /></div>
        </div>
      </Section>

      {/* 2. Vision / Mission / Values */}
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {a.cards.map((c) => {
            const Icon = icons[c.icon];
            return (
              <GlassCard key={c.title} hover className="p-6">
                <Icon size={36} strokeWidth={1.3} stroke="url(#brandGrad)" />
                <h2 className="mt-4 text-lg font-extrabold text-navy">{c.title}</h2>
                <p className="mt-2 text-sm text-body">{c.text}</p>
              </GlassCard>
            );
          })}
        </div>
      </Section>

      {/* 3. Stats */}
      <Section>
        <SectionHeading lead="Our" grad="Numbers" center />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {siteConfig.stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      </Section>

      {/* 4. Timeline */}
      <Section>
        <SectionHeading lead="Our" grad="Journey" center />
        <Timeline />
      </Section>

      <CTASection />
    </PageTransition>
  );
}
