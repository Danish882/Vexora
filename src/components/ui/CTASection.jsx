import Section from "./Section.jsx";
import GlassCard from "./GlassCard.jsx";
import GradientButton from "./GradientButton.jsx";
import { siteConfig } from "../../data/siteConfig.js";

// Call-to-action banner shown at the bottom of pages.
export default function CTASection() {
  const c = siteConfig.cta;
  return (
    <Section>
      <GlassCard className="flex flex-col items-center gap-5 px-6 py-10 text-center sm:px-12">
        <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{c.title}</h2>
        <p className="max-w-lg text-body">{c.text}</p>
        <GradientButton to="/contact">{c.button}</GradientButton>
      </GlassCard>
    </Section>
  );
}
