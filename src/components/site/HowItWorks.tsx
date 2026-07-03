import { Upload, Cpu, Download } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload",
    desc: "Drop any JPG, PNG or HEIC — up to 25MB per image, or batch by folder.",
  },
  {
    icon: Cpu,
    title: "AI Processing",
    desc: "Our edge-refinement model isolates the subject in under two seconds.",
  },
  {
    icon: Download,
    title: "Download",
    desc: "Export a transparent PNG, WebP, or a marketplace-ready white background.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            How it works
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gradient-silver">
            Three steps to a perfect cut.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="group relative glass rounded-3xl p-8 transition hover:-translate-y-1 hover:border-white/20"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  0{i + 1}
                </span>
                <div className="h-10 w-10 rounded-2xl glass flex items-center justify-center">
                  <s.icon className="h-4 w-4" />
                </div>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
              <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
