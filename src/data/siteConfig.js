// All editable company content lives here.
// Everything marked TODO is example data from the design screenshots - replace with real data.
export const siteConfig = {
  name: "Vexora",
  subtitle: "Digital Technologies",
  tagline: "We engineer fluid digital experiences, bespoke AI, and cloud technology that redefines velocity.", // TODO

  home: {
    heading: [{ t: "THE DIGITAL" }, { t: "INFINITY", g: true }, { t: "UNFOLDED" }], // TODO
    paragraph:
      "We build websites, mobile apps and digital campaigns that help your business grow.", // TODO
    primaryButton: "Explore the Motion",
    reelLabel: "Watch Reel",
    reelDuration: "01:24",
    reelUrl: "", // TODO: add a video link (mp4 URL). Leave empty to show "coming soon".
    steps: ["01 / DISCOVER", "02 / ARCHITECT", "03 / SCALE"],
    activeStep: 1,
  },

  about: {
    label: "WHO WE ARE // OUR JOURNEY",
    paragraph:
      "We engineer fluid digital experiences, bespoke AI, and cloud technology that redefines velocity.", // TODO
    cards: [
      { icon: "gem", title: "Our Vision", text: "Pioneering the next wave of digital intelligence and seamless software ecosystems." }, // TODO
      { icon: "network", title: "Our Mission", text: "Empowering enterprises through scalable engineering, AI-driven automation, and human-centric design." }, // TODO
      { icon: "hexagon", title: "Core Values", text: "Uncompromising innovation, relentless excellence, and collaborative transparency across every build." }, // TODO
    ],
  },

  services: {
    paragraph: "We design, build and promote digital products for growing businesses.", // TODO
    steps: ["01 / CONSULT", "02 / BUILD", "03 / DEPLOY", "04 / SCALE"],
    deliveryBadge: "99.9% Project Delivery", // TODO: real number or set to ""
  },

  contact: {
    paragraph: "Have an idea or project in mind? Let's engineer something extraordinary together.",
    emails: ["vexoradigitaltechnologies@gmail.com"],
    phone: "+92 327 1822449",
    responseTime: "Response Time: Under 24 Hours", // TODO
    online: true,
    social: [], // social links removed for now (add { name, icon, url } items later)
  },

  // TODO: example numbers from the design - replace with real ones (or delete an item)
  stats: [
    { value: 150, suffix: "+", label: "Projects Delivered" },
    { value: 99.9, suffix: "%", decimals: 1, label: "Client Satisfaction" },
    { value: 99.9, suffix: "%", decimals: 1, label: "Uptime" },
    { text: "Global", label: "Reach" },
  ],

  // Client story shown on the Home page
  testimonial: {
    label: "Client story",
    title: "From all-paper to fully connected",
    text: "Fogarty Construction is one of our longest-running relationships — a business we helped move from paper files to email, a professional website, and ongoing support they can count on.",
    quote: "Vexora helped our business start to finish with technology. Before, we were all paper — now we have email, computers, a professional website, and a social presence. And I always have support when I need it.",
    author: "Matthew Fogarty",
    company: "Fogarty Construction",
  },

  cta: {
    title: "Ready to start your project?",
    text: "Tell us what you need and we will get back to you.",
    button: "Contact Us",
  },
};
