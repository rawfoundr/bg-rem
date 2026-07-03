import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How many free images do I get?",
    a: "Every account gets 5 background removals every month, forever. No credit card required to start.",
  },
  {
    q: "What image formats are supported?",
    a: "Upload JPG, PNG, WebP, or HEIC up to 25MB. Export as transparent PNG, WebP, or optimized JPG in up to 4K resolution.",
  },
  {
    q: "How accurate is the AI on hair and fine edges?",
    a: "BG Rem's edge-refinement model is trained specifically on hair, fur, glass, and semi-transparent objects, delivering studio-level results in under two seconds.",
  },
  {
    q: "Can I process images in bulk?",
    a: "Yes. Pro plans include batch processing for up to 500 images per job with marketplace presets for Amazon, Shopify, Etsy, and eBay.",
  },
  {
    q: "Do you offer a developer API?",
    a: "Absolutely. Our REST API and webhooks run under 200ms P95 with enterprise SLAs available on request.",
  },
  {
    q: "Is my data private?",
    a: "Images are processed in isolated environments and deleted from our servers within 24 hours unless you choose to save them to your library.",
  },
];

export function FAQ() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            FAQ
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gradient-silver">
            Answers, at a glance.
          </h2>
        </div>

        <div className="mt-12 glass-strong rounded-3xl p-2 md:p-4">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-white/10 px-4 last:border-b-0"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
