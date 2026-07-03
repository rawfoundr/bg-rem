import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    tag: "Forever",
    desc: "Everything you need to try the studio.",
    features: [
      "5 background removals / month",
      "HD PNG export",
      "Basic magic eraser",
      "Web app access",
    ],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$12",
    tag: "per month",
    desc: "For sellers, designers and creators who ship daily.",
    features: [
      "Unlimited background removals",
      "Batch processing up to 500 images",
      "4K export & AI upscaler",
      "AI shadows, smart crop & backgrounds",
      "Marketplace presets",
      "Priority processing",
    ],
    cta: "Upgrade to Pro",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    tag: "Volume pricing",
    desc: "For teams and platforms integrating at scale.",
    features: [
      "Dedicated API & webhooks",
      "99.99% uptime SLA",
      "SSO, SCIM & audit logs",
      "Custom model fine-tuning",
      "Solutions engineering",
    ],
    cta: "Talk to sales",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Pricing
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gradient-silver">
            Simple, transparent, scale-ready.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Start free. Upgrade the moment you need more. Cancel any time.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-3xl p-8 transition hover:-translate-y-1 ${
                t.highlight
                  ? "glass-strong border-white/25 shadow-[0_0_60px_-20px_rgba(255,255,255,0.25)]"
                  : "glass"
              }`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white text-black px-3 py-1 text-[10px] font-semibold tracking-widest uppercase">
                  Most popular
                </span>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold">{t.name}</h3>
                <span className="text-xs text-muted-foreground">{t.tag}</span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight text-gradient-silver">
                  {t.price}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t.desc}</p>
              <a
                href="#cta"
                className={`mt-6 block w-full rounded-full py-3 text-center text-sm font-medium transition ${
                  t.highlight
                    ? "bg-white text-black hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                    : "glass hover:bg-white/10"
                }`}
              >
                {t.cta}
              </a>
              <ul className="mt-8 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
