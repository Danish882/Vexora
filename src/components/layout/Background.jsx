// Soft gradient blobs + faint translucent ribbons behind every page.
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-blue-300/25 blur-[110px]" />
      <div className="absolute right-[-120px] top-[-80px] h-[460px] w-[460px] rounded-full bg-purple-300/30 blur-[120px]" />
      <div className="absolute bottom-[-140px] left-1/3 h-[380px] w-[380px] rounded-full bg-sky-200/40 blur-[110px]" />
      <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ribbon" x1="0" x2="1">
            <stop offset="0" stopColor="#3B9EFF" stopOpacity=".28" />
            <stop offset="1" stopColor="#A855F7" stopOpacity=".28" />
          </linearGradient>
        </defs>
        <path d="M-50 700 C 300 500, 600 820, 900 560 S 1300 300, 1500 420" fill="none" stroke="url(#ribbon)" strokeWidth="46" strokeLinecap="round" />
        <path d="M-50 740 C 320 560, 620 860, 920 600 S 1300 360, 1500 470" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3" />
      </svg>
    </div>
  );
}
