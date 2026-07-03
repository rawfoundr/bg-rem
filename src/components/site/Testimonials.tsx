import { Star } from "lucide-react";

const items = [
  {
    quote:
      "We replaced a full editing pipeline with BG Rem. Product photos ship the same day they're shot.",
    name: "Amelia Chen",
    role: "Head of Ecommerce, Northline",
    initials: "AC",
  },
  {
    quote:
      "The edge quality is better than what our retoucher was delivering. And it's 400x faster.",
    name: "Marcus Vale",
    role: "Creative Director, Studio Kova",
    initials: "MV",
  },
  {
    quote:
      "As a Shopify seller, this paid for itself in the first afternoon. Batch mode is unreal.",
    name: "Priya Rao",
    role: "Founder, Halcyon Ceramics",
    initials: "PR",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Loved by operators
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gradient-silver">
            Teams who ship, ship with BG Rem.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.name}
              className="glass rounded-3xl p-8 transition hover:-translate-y-1 hover:border-white/25"
            >
              <div className="flex gap-0.5 text-white/90">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 text-[15px] leading-relaxed text-foreground/95">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full glass-strong flex items-center justify-center text-sm font-medium">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
