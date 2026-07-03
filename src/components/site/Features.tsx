import {
  Scissors,
  Layers,
  Sun,
  Crop,
  Eraser,
  Image as ImageIcon,
  Wand2,
  ArrowUpCircle,
  UserSquare,
  Store,
  Terminal,
  History,
} from "lucide-react";

const features = [
  { icon: Scissors, title: "AI Background Removal", desc: "Hair-level precision on people, products, and complex edges." },
  { icon: Layers, title: "Batch Processing", desc: "Drop 500 images. Get 500 perfect cutouts. No queue." },
  { icon: Sun, title: "AI Shadow", desc: "Realistic contact and drop shadows that ground your product." },
  { icon: Crop, title: "Smart Crop", desc: "Auto-crop to marketplace ratios with subject centering." },
  { icon: Eraser, title: "Magic Eraser", desc: "Remove tags, wires, reflections and passersby in one click." },
  { icon: ImageIcon, title: "HD Export", desc: "Export up to 4K PNG, WebP, or optimized JPG with transparency." },
  { icon: Wand2, title: "Background Generator", desc: "Generate studio backdrops, gradients, and lifestyle scenes." },
  { icon: ArrowUpCircle, title: "Image Upscaler", desc: "Upscale to 4x with detail preservation for hero shots." },
  { icon: UserSquare, title: "Resume Photos", desc: "Turn a selfie into a polished, ID-compliant portrait." },
  { icon: Store, title: "Marketplace Export", desc: "One-tap presets for Amazon, Shopify, Etsy, and eBay." },
  { icon: Terminal, title: "Developer API", desc: "REST + webhooks. Under 200ms P95. Enterprise SLAs." },
  { icon: History, title: "Version History", desc: "Every edit, restorable. Team libraries synced in realtime." },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Features
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gradient-silver">
            A complete studio, without the studio.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything a modern seller, designer, or team needs to ship
            world-class product imagery — in one refined workspace.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative glass rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-white/25"
            >
              <div className="h-10 w-10 rounded-xl glass flex items-center justify-center group-hover:bg-white/10 transition">
                <f.icon className="h-4 w-4" />
              </div>
              <h3 className="mt-5 text-base font-semibold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
