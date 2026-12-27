import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import ServiceIllustration from "./ServiceIllustration.jsx";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.div
      id={service.id}
      className="h-full scroll-mt-28"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
    >
      <GlassCard
        hover
        className="group relative flex h-full flex-col gap-5 overflow-hidden p-6"
      >
        {/* big faded number */}
        <span className="text-gradient pointer-events-none absolute right-5 top-3 text-6xl font-black opacity-[0.12] transition duration-500 group-hover:-translate-y-1 group-hover:opacity-25">
          {service.number}
        </span>
        {/* gradient sweep line on hover */}
        <span className="bg-gradient-brand absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />

        <ServiceIllustration
          service={service}
          className="h-14 w-14 object-contain"
        />
        <div>
          <h3 className="text-lg font-extrabold leading-snug text-navy">
            {service.title}
          </h3>
          <p className="mt-1.5 text-sm text-body">{service.subtitle}</p>
        </div>
        <Link
          to={`https://vexoraservices.vercel.app/`}
          target="_blank"
          className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-brand-purple"
        >
          Learn More{" "}
          <ArrowRight
            size={16}
            className="transition group-hover:translate-x-1.5"
          />
        </Link>
      </GlassCard>
    </motion.div>
  );
}
