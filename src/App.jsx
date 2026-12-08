import { useState, useEffect } from "react";
import "./styles/animations.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Demos from "./pages/Demos";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { BRAND } from "./data/content";

const PAGES = {
  home: Home,
  services: Services,
  demos: Demos,
  about: About,
  contact: Contact,
};
const TITLES = {
  home: "Vexora Digital Agency",
  services: "Services",
  demos: "Projects",
  about: "About",
  contact: "Contact",
};
export default function App() {
  const [page, setPage] = useState(() => window.location.hash.slice(1));
  const go = (p) => {
    setPage(p);
    window.location.hash = p;
    window.scrollTo({ top: 0 });
  };
  useEffect(() => {
    const names = { demos: "Projects" };
    document.title =
      page === "home"
        ? "Vexora Digital Agency"
        : names[page] || page[0].toUpperCase() + page.slice(1);
  }, [page]);
  useEffect(() => {
    document.title = TITLES[page] || "Vexora Digital Agency";
  }, [page]);
  const View = PAGES[page] || Home;
  return (
    <div className="min-h-screen bg-[#02030f] font-sans text-slate-200 antialiased">
      <Navbar page={page} go={go} />
      <main className="pt-20">
        <View go={go} />
      </main>
      <Footer />
    </div>
  );
}
