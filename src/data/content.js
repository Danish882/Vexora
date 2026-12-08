import {
  Palette,
  Video,
  Share2,
  Search,
  Megaphone,
  Code2,
  Smartphone,
} from "lucide-react";

export const BRAND = "Vexora Digital Agency";
export const EMAIL = "hello@vexora.com"; // TODO: replace
export const PHONE = "+1 (000) 000-0000"; // TODO: replace

export const SERVICES = [
  {
    id: "design",
    icon: Palette,
    title: "Graphic Designing",
    price: "$299",
    desc: "Logos, brand identity, ads and print-ready creatives that make your brand unforgettable.",
    points: ["Logo & brand kit", "Social & ad creatives", "Packaging & print"],
  },
  {
    id: "video",
    icon: Video,
    title: "Video Editing",
    price: "$199",
    desc: "Cinematic edits, reels, YouTube content and promos that hold attention and drive action.",
    points: ["Reels, Shorts & TikTok", "YouTube long-form", "Motion graphics"],
  },
  {
    id: "social",
    icon: Share2,
    title: "Social Media Management",
    price: "$499/mo",
    desc: "Strategy, content calendars, posting and community management across every platform.",
    points: [
      "Content calendar",
      "Daily posting & engagement",
      "Monthly analytics report",
    ],
  },
  {
    id: "seo",
    icon: Search,
    title: "Search Engine Optimization",
    price: "$599/mo",
    desc: "Rank higher on Google in the US market with technical, on-page and local SEO.",
    points: [
      "Keyword & competitor research",
      "Technical & on-page SEO",
      "Local SEO & link building",
    ],
  },
  {
    id: "marketing",
    icon: Megaphone,
    title: "Digital Marketing",
    price: "$799/mo",
    desc: "Performance campaigns on Google, Meta and email that turn clicks into customers.",
    points: [
      "Google & Meta Ads",
      "Email & funnel automation",
      "Conversion tracking",
    ],
  },
  {
    id: "web",
    icon: Code2,
    title: "Web Development",
    price: "$999",
    desc: "Fast, secure, conversion-focused websites and web apps built with modern tech.",
    points: ["React / Next.js", "E-commerce & CMS", "Speed & SEO optimized"],
  },
  {
    id: "app",
    icon: Smartphone,
    title: "App Development",
    price: "$1,999",
    desc: "Custom iOS and Android apps with clean UI, secure backend and smooth performance.",
    points: [
      "iOS & Android (React Native / Flutter)",
      "UI/UX design & API integration",
      "App Store & Play Store launch",
    ],
  },
];

export const DEMOS = [
  {
    cat: "design",
    title: "Nova Brand Identity",
    tag: "Graphic Designing",
    g: "from-blue-500 to-cyan-400",
  },
  {
    cat: "video",
    title: "Product Launch Reel",
    tag: "Video Editing",
    g: "from-purple-500 to-pink-500",
  },
  {
    cat: "social",
    title: "FitLife Social Growth +240%",
    tag: "Social Media",
    g: "from-indigo-500 to-blue-400",
  },
  {
    cat: "seo",
    title: "Austin Law Firm Rank #1",
    tag: "SEO",
    g: "from-emerald-400 to-cyan-500",
  },
  {
    cat: "marketing",
    title: "SaaS Ads – 4.8x ROAS",
    tag: "Digital Marketing",
    g: "from-fuchsia-500 to-purple-600",
  },
  {
    cat: "web",
    title: "Luxe Store E-commerce",
    tag: "Web Development",
    g: "from-sky-400 to-indigo-600",
  },
  {
    cat: "app",
    title: "FoodGo Delivery App",
    tag: "App Development",
    g: "from-orange-400 to-pink-500",
  },
];

export const REVIEWS = [
  {
    n: "Michael R.",
    r: "CEO, Brightline (NY)",
    t: "Vexora doubled our inbound leads in 90 days. Professional, fast and creative.",
  },
  {
    n: "Sarah K.",
    r: "Founder, Bloom Co. (CA)",
    t: "Our new website and branding look world-class. Customers notice immediately.",
  },
  {
    n: "David L.",
    r: "Marketing Lead, Northwave (TX)",
    t: "Best ROI we've had from any agency. Transparent reporting every month.",
  },
];
