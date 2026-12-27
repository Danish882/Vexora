import PageTransition from "../components/layout/PageTransition.jsx";
import Section from "../components/ui/Section.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import GlassCard from "../components/ui/GlassCard.jsx";
import CTASection from "../components/ui/CTASection.jsx";
import ServiceCard from "../components/sections/ServiceCard.jsx";
import ProcessSteps from "../components/sections/ProcessSteps.jsx";
import { services } from "../data/services.js";
import { siteConfig } from "../data/siteConfig.js";

export default function Services() {
  const s = siteConfig.services;
  return (
    <PageTransition>
      {/* 1. Intro */}
      <Section className="lg:!py-14">
        <PageHeading lines={[{ t: "OUR" }, { t: "SERVICES", g: true }]} />
        <p className="mt-5 max-w-xl text-body">{s.paragraph}</p>
      </Section>

      {/* 2. All services */}
      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((svc, i) => <ServiceCard key={svc.id} service={svc} index={i} />)}
        </div>
      </Section>

      {/* 3. Process */}
      <Section>
        <SectionHeading lead="How We" grad="Work" center />
        <GlassCard className="px-6 py-8 sm:px-10">
          <ProcessSteps steps={s.steps} active={s.steps.length - 1} />
          {s.deliveryBadge && (
            <div className="mt-8 text-center">
              <span className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-navy">
                {s.deliveryBadge} <span className="bg-gradient-brand h-2 w-2 rounded-full" />
              </span>
            </div>
          )}
        </GlassCard>
      </Section>

      <CTASection />
    </PageTransition>
  );
}
