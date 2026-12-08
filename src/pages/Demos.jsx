import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Head, Btn } from "../components/ui";
import { SERVICES, DEMOS } from "../data/content";

export default function Demos({ go }) {
  const [f, setF] = useState("all");
  const list = DEMOS.filter((d) => f === "all" || d.cat === f);
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Head
        eyebrow="Our Projects"
        title="Work That Speaks for Itself"
        sub="A selection of sample projects across our services."
      />{" "}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {["all", ...SERVICES.map((s) => s.id)].map((c) => (
          <button
            key={c}
            onClick={() => setF(c)}
            className={`rounded-full px-5 py-2 text-sm font-medium capitalize transition ${f === c ? "bg-gradient-to-r from-blue-600 to-fuchsia-600 text-white" : "border border-white/15 text-slate-300 hover:bg-white/10"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {list.map((d) => (
          <div
            key={d.title}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-2"
          >
            <div
              className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${d.g}`}
            >
              <div className="absolute inset-0 bg-black/30 transition group-hover:bg-black/0" />
              <div
                className="relative h-24 w-24 rounded-full border-4 border-white/40"
                style={{
                  animation: "spinSlow 8s linear infinite",
                  borderTopColor: "white",
                }}
              />
            </div>
            <div className="p-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                {d.tag}
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">{d.title}</h3>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-14 text-center">
        <Btn onClick={() => go("contact")}>
          Start Your Project <ArrowRight size={18} />
        </Btn>
      </div>
    </section>
  );
}
