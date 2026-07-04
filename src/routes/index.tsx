import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { TrustedBy } from "@/components/site/TrustedBy";
import { Demo } from "@/components/site/Demo";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Features } from "@/components/site/Features";
import { WhyUs } from "@/components/site/WhyUs";
import { Pricing } from "@/components/site/Pricing";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Footer } from "@/components/site/Footer";
import { History } from "@/components/site/History";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      {
        name: "keywords",
        content:
          "background remover, AI background removal, remove image background, product photo editor, ecommerce photo tools, AI photo enhancer",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "BG Rem",
          applicationCategory: "DesignApplication",
          operatingSystem: "Web",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            ratingCount: "2140",
          },
          description:
            "AI background remover and image enhancement studio. 5 free backgrounds every month.",
        }),
      },
    ],
  }),
});

function Index() {
  const [showHistory, setShowHistory] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);

  const handleSelectHistory = (item: any) => {
    setSelectedImage(item.originalUrl);
    setProcessedImage(item.processedUrl);
    setShowHistory(false);
    // Scroll to top when selecting history item
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-dvh">
      <Navbar onOpenHistory={() => setShowHistory(true)} />
      <main>
        <Hero
          initialSelectedImage={selectedImage}
          initialProcessedImage={processedImage}
          onSelectedImageChange={setSelectedImage}
          onProcessedImageChange={setProcessedImage}
        />
        <TrustedBy />
        <Demo
          initialSelectedImage={selectedImage}
          initialProcessedImage={processedImage}
          onSelectedImageChange={setSelectedImage}
          onProcessedImageChange={setProcessedImage}
        />
        <HowItWorks />
        <Features />
        <WhyUs />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      {showHistory && (
        <History onClose={() => setShowHistory(false)} onSelectHistory={handleSelectHistory} />
      )}
    </div>
  );
}
