import { BRAND } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 text-center text-sm text-slate-500">
      <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
      <p className="mt-2">Privacy Policy · Terms of Service</p>
    </footer>
  );
}
