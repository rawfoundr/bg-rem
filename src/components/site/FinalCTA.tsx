import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden glass-strong rounded-[2.5rem] px-6 py-20 md:py-28 text-center">
          <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-white/[0.08] blur-3xl" />
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />

          <p className="relative text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Ready in seconds
          </p>
          <h2 className="relative mt-4 text-5xl md:text-6xl font-semibold tracking-tight text-gradient-silver max-w-3xl mx-auto">
            Transform your first image, free.
          </h2>
          <p className="relative mt-5 text-muted-foreground max-w-xl mx-auto">
            5 background removals every month. No card. No trial timer. Just
            press upload.
          </p>
          <div className="relative mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#demo"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition hover:scale-[1.03] hover:shadow-[0_0_50px_rgba(255,255,255,0.35)]"
            >
              Get started free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-medium hover:bg-white/10 transition"
            >
              See pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
