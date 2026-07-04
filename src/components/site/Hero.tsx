import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Download } from "lucide-react";
import logo from "@/assets/logo.png";
import { Uploader } from "./Uploader";

interface HeroProps {
  initialSelectedImage?: string | null;
  initialProcessedImage?: string | null;
  onSelectedImageChange?: (url: string | null) => void;
  onProcessedImageChange?: (url: string | null) => void;
}

export function Hero({ 
  initialSelectedImage = null, 
  initialProcessedImage = null,
  onSelectedImageChange,
  onProcessedImageChange
}: HeroProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(initialSelectedImage);
  const [processedImage, setProcessedImage] = useState<string | null>(initialProcessedImage);

  // Sync state when initial props change
  useEffect(() => {
    setSelectedImage(initialSelectedImage);
  }, [initialSelectedImage]);

  useEffect(() => {
    setProcessedImage(initialProcessedImage);
  }, [initialProcessedImage]);

  const handleDownload = async () => {
    if (!processedImage) return;
    try {
      const response = await fetch(processedImage);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'bg-removed.png';
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading:', error);
      alert('Error downloading image');
    }
  };

  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-white/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-10 h-64 w-64 rounded-full bg-white/[0.04] blur-3xl animate-float-slow" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-muted-foreground"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>New</span>
          <span className="h-3 w-px bg-white/15" />
          <span className="text-foreground/90">5 free backgrounds every month</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mx-auto mt-6 max-w-4xl text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02] text-gradient-silver"
        >
          Studio-quality background removal, powered by AI.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-muted-foreground"
        >
          Remove image backgrounds in seconds and instantly transform product photos
          into professional, marketplace-ready assets. No Photoshop. No learning curve.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Uploader
            buttonText="Upload an image"
            buttonVariant="primary"
            onImageSelect={(_, url) => {
              setSelectedImage(url);
              setProcessedImage(null);
              onSelectedImageChange?.(url);
              onProcessedImageChange?.(null);
            }}
            onBackgroundRemoved={(url) => {
              setProcessedImage(url);
              onProcessedImageChange?.(url);
            }}
          />
          {processedImage && (
            <button
              onClick={handleDownload}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              <Download className="h-4 w-4" />
              Download PNG
            </button>
          )}
          {!selectedImage && (
            <a
              href="#features"
              className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium transition hover:bg-white/10"
            >
              Explore features
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          )}
        </motion.div>

        {/* Live preview card */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-white/5 blur-2xl" />
          <div className="glass-strong rounded-[2rem] p-3 md:p-4 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[oklch(0.11_0.005_260)]">
              {/* Fake app chrome */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="text-[11px] text-muted-foreground tracking-wide">
                  bgrem.app / studio
                </div>
                <div className="w-10" />
              </div>
              {/* Preview canvas */}
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div
                  className="relative aspect-square md:aspect-auto md:h-[380px] flex items-center justify-center"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, oklch(0.25 0.01 260), oklch(0.16 0.005 260))",
                  }}
                >
                  <img
                    src={selectedImage || logo}
                    alt="Original image"
                    className="h-56 w-56 object-contain opacity-95"
                  />
                  <span className="absolute top-3 left-3 rounded-full glass px-2.5 py-1 text-[10px] tracking-wide">
                    BEFORE
                  </span>
                </div>
                <div
                  className="relative aspect-square md:aspect-auto md:h-[380px] flex items-center justify-center"
                  style={{
                    backgroundImage:
                      "repeating-conic-gradient(oklch(0.22 0 0) 0% 25%, oklch(0.18 0 0) 0% 50%)",
                    backgroundSize: "24px 24px",
                  }}
                >
                  <img
                    src={processedImage || selectedImage || logo}
                    alt="Background removed"
                    className="h-56 w-56 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white text-black px-2.5 py-1 text-[10px] font-medium tracking-wide">
                    AFTER
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
