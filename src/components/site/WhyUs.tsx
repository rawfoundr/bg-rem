import { Check, X } from "lucide-react";

const rows = [
  { label: "Time to result", us: "Under 2 seconds", them: "20–60 minutes" },
  { label: "Skill required", us: "None. One click.", them: "Advanced Photoshop" },
  { label: "Edge precision", us: "AI edge refinement", them: "Manual masking" },
  { label: "Batch of 100 photos", us: "One drag & drop", them: "Repeat 100 times" },
  { label: "Cost per image", us: "From $0", them: "$5–$20 designer fee" },
];

export function WhyUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Why BG Rem
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gradient-silver">
            The old way is slow. This isn't.
          </h2>
        </div>

        <div className="mt-12 glass-strong rounded-3xl overflow-hidden">
          <div className="grid grid-cols-3 border-b border-white/10 text-xs uppercase tracking-widest text-muted-foreground">
            <div className="p-5">Compared</div>
            <div className="p-5 border-l border-white/10 text-foreground">BG Rem</div>
            <div className="p-5 border-l border-white/10">Traditional editing</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`grid grid-cols-3 text-sm ${
                i !== rows.length - 1 ? "border-b border-white/5" : ""
              }`}
            >
              <div className="p-5 text-muted-foreground">{r.label}</div>
              <div className="p-5 border-l border-white/10 flex items-center gap-2">
                <Check className="h-4 w-4 text-white" /> {r.us}
              </div>
              <div className="p-5 border-l border-white/10 flex items-center gap-2 text-muted-foreground">
                <X className="h-4 w-4" /> {r.them}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
