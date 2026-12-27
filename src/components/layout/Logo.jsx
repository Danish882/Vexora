import { useState } from "react";
import { siteConfig } from "../../data/siteConfig.js";

// Vexora lockup: infinity mark + "VEXORA" wordmark + tagline. Built for dark backgrounds.
// Images: /public/images/logo-icon.png and /public/images/logo-text.png (transparent PNGs).
export default function Logo({ size = "md", className = "" }) {
  const [failed, setFailed] = useState(false);
  const lg = size === "lg";
  if (failed)
    return <span className={`font-extrabold tracking-[0.2em] text-white ${lg ? "text-2xl" : "text-lg"} ${className}`}>{siteConfig.name.toUpperCase()}</span>;
  return (
    <div className={`flex items-center ${lg ? "gap-3.5" : "gap-2.5"} ${className}`}>
      <img src="/images/logo-icon.png" alt="" aria-hidden="true" className={`w-auto ${lg ? "h-12" : "h-8"}`} onError={() => setFailed(true)} />
      <div className="flex flex-col items-start">
        <img src="/images/logo-text.png" alt={siteConfig.name} className={`w-auto ${lg ? "h-[22px]" : "h-[15px]"}`} onError={() => setFailed(true)} />
        <span className={`mt-1 whitespace-nowrap font-semibold uppercase text-slate-300 ${lg ? "text-[9px] tracking-[0.32em]" : "text-[6.5px] tracking-[0.3em]"}`}>
          {siteConfig.subtitle}
        </span>
      </div>
    </div>
  );
}
