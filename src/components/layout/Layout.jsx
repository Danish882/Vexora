import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import Background from "./Background.jsx";

export default function Layout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Shared gradient used for gradient-stroked icons */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3B9EFF" />
            <stop offset="1" stopColor="#A855F7" />
          </linearGradient>
        </defs>
      </svg>
      <Background />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
