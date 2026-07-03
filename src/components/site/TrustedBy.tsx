const logos = ["Shopify", "Amazon", "Etsy", "Notion", "Figma", "Framer"];
const stats = [
  { value: "1.8s", label: "Avg. processing time" },
  { value: "99.4%", label: "Edge accuracy" },
  { value: "12M+", label: "Images processed" },
  { value: "180+", label: "Countries served" },
];

export function TrustedBy() {
  return (
    <section className="relative border-y border-white/5 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by teams building the world's best product catalogs
        </p>
        <div className="mt-8 grid grid-cols-3 md:grid-cols-6 gap-6 items-center">
          {logos.map((l) => (
            <div
              key={l}
              className="text-center text-lg font-semibold tracking-tight text-white/50 hover:text-white/90 transition"
            >
              {l}
            </div>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-2xl p-6 text-center transition hover:-translate-y-0.5 hover:border-white/20"
            >
              <div className="text-3xl md:text-4xl font-semibold text-gradient-silver">
                {s.value}
              </div>
              <div className="mt-1.5 text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
