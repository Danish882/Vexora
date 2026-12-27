import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageTransition from "../components/layout/PageTransition.jsx";
import Section from "../components/ui/Section.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import GradientButton from "../components/ui/GradientButton.jsx";
import ServiceChip from "../components/ui/ServiceChip.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import Testimonial from "../components/sections/Testimonial.jsx";
import CTASection from "../components/ui/CTASection.jsx";
import InfinityLoop from "../components/sections/InfinityLoop.jsx";
import ServiceCard from "../components/sections/ServiceCard.jsx";
import { siteConfig } from "../data/siteConfig.js";
import { services, HOME_SERVICES_COUNT } from "../data/services.js";

// Chip positions around the logo (one per service, symmetrical corners)
const positions = [
  "left-0 top-2",
  "right-0 top-[10%]",
  "left-[2%] bottom-[8%]",
  "right-[3%] bottom-2",
];

export default function Home() {
  const h = siteConfig.home;
  const [reelOpen, setReelOpen] = useState(false);
  const homeServices = services.slice(0, HOME_SERVICES_COUNT);

  useEffect(() => {
    if (!reelOpen) return;
    const onKey = (e) => e.key === "Escape" && setReelOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reelOpen]);

  return (
    <PageTransition>
      {/* 1. Hero */}
      <Section className="lg:!py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <PageHeading lines={h.heading} />
            <p className="mt-5 max-w-md text-body">{h.paragraph}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <GradientButton to="/services">{h.primaryButton}</GradientButton>
              <button
                onClick={() => setReelOpen(true)}
                className="flex items-center gap-3 text-left"
                aria-haspopup="dialog"
              >
                {/* <span className="glass flex h-11 w-11 items-center justify-center rounded-full">
                  <Play size={16} fill="#12143a" stroke="none" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-bold text-navy">
                    {h.reelLabel}
                  </span>
                  <span className="text-body">({h.reelDuration})</span>
                </span> */}
              </button>
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/3.4] w-full max-w-[580px]">
            <InfinityLoop className="absolute inset-0 flex items-center justify-center" />
            {services.map((s, i) => (
              <ServiceChip
                key={s.id}
                service={s}
                index={i}
                className={`${positions[i]} max-w-[58%]`}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* 2. Services preview (first 3) */}
      <Section>
        <SectionHeading
          lead="Our"
          grad="Services"
          text={siteConfig.services.paragraph}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {homeServices.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
        <div className="mt-8">
          <GradientButton to="/services">View All Services</GradientButton>
        </div>
      </Section>

      {/* 3. About teaser + stats */}
      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              lead="About"
              grad={siteConfig.name}
              text={siteConfig.about.paragraph}
            />
            <GradientButton to="/about">Learn More</GradientButton>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {siteConfig.stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Client story */}
      <Testimonial />

      {/* 5. CTA */}
      <CTASection />

      <AnimatePresence>
        {reelOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Showreel"
            onClick={() => setReelOpen(false)}
          >
            <motion.div
              className="glass relative w-full max-w-3xl rounded-3xl p-4"
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setReelOpen(false)}
                className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 shadow"
                aria-label="Close video"
              >
                <X size={18} />
              </button>
              {h.reelUrl ? (
                <video
                  src={h.reelUrl}
                  controls
                  autoPlay
                  className="w-full rounded-2xl"
                />
              ) : (
                <div className="flex aspect-video items-center justify-center rounded-2xl bg-white/60 text-lg font-medium text-body">
                  Showreel coming soon.
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
