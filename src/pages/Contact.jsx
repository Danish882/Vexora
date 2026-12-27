import PageTransition from "../components/layout/PageTransition.jsx";
import Section from "../components/ui/Section.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import ContactForm from "../components/sections/ContactForm.jsx";
import ContactInfo from "../components/sections/ContactInfo.jsx";
import { siteConfig } from "../data/siteConfig.js";

export default function Contact() {
  return (
    <PageTransition>
      {/* 1. Intro */}
      <Section className="lg:!py-14">
        <PageHeading lines={[{ t: "GET IN" }, { t: "TOUCH", g: true }]} />
        <p className="mt-5 max-w-lg text-body">{siteConfig.contact.paragraph}</p>
      </Section>

      {/* 2. Form + contact details */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <ContactForm />
          <ContactInfo />
        </div>
      </Section>
    </PageTransition>
  );
}
