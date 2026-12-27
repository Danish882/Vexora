import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Section from "../ui/Section.jsx";
import { siteConfig } from "../../data/siteConfig.js";

// Client story: intro on the left, quote card on the right.
export default function Testimonial() {
  const t = siteConfig.testimonial;
  return (
    <Section>
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-gradient text-sm font-extrabold uppercase tracking-widest">{t.label}</span>
          <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-3xl">{t.title}</h2>
          <p className="mt-4 max-w-md text-body">{t.text}</p>
        </motion.div>

        <motion.figure
          className="glass relative overflow-hidden rounded-[28px] bg-white/80 py-8 pl-8 pr-6 sm:py-10 sm:pl-12 sm:pr-10"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          {/* gradient accent bar that grows in */}
          <motion.span
            aria-hidden="true"
            className="bg-gradient-brand absolute inset-y-0 left-0 w-1.5 origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          />
          <Quote aria-hidden="true" size={44} strokeWidth={1.5} className="absolute right-6 top-5 text-brand-purple opacity-15" />
          <blockquote className="relative text-lg font-semibold leading-relaxed text-navy sm:text-xl">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-6 text-sm">
            <span className="font-extrabold text-navy">{t.author}</span>
            <span className="text-muted"> — {t.company}</span>
          </figcaption>
        </motion.figure>
      </div>
    </Section>
  );
}
