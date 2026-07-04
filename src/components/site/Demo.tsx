import { useRef, useState, useEffect } from "react";
import { Download } from "lucide-react";
import logo from "@/assets/logo.png";
import { Uploader } from "./Uploader";

interface DemoProps {
  initialSelectedImage?: string | null;
  initialProcessedImage?: string | null;
  onSelectedImageChange?: (url: string | null) => void;
  onProcessedImageChange?: (url: string | null) => void;
}

export function Demo({ 
  initialSelectedImage = null, 
  initialProcessedImage = null,
  onSelectedImageChange,
  onProcessedImageChange
}: DemoProps) {
  const [pos, setPos] = useState(52);
  const [selectedImage, setSelectedImage] = useState<string | null>(initialSelectedImage);
  const [processedImage, setProcessedImage] = useState<string | null>(initialProcessedImage);
  const ref = useRef<HTMLDivElement>(null);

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

  const onMove = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  return (
    <section id="demo" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Interactive demo
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gradient-silver">
            See the edge. Drag to reveal.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Compare a raw product shot to a perfectly cut, marketplace-ready
            asset. Slide the divider to see hair-level precision.
          </p>
        </div>

        <div className="mt-10 glass-strong rounded-3xl p-3 md:p-4">
          <div
            ref={ref}
            onMouseMove={(e) => e.buttons === 1 && onMove(e.clientX)}
            onTouchMove={(e) => onMove(e.touches[0].clientX)}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 select-none cursor-ew-resize"
            style={{
              backgroundImage:
                "linear-gradient(135deg, oklch(0.24 0.01 260), oklch(0.14 0.005 260))",
            }}
          >
            {/* AFTER (checkered) */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(oklch(0.22 0 0) 0% 25%, oklch(0.18 0 0) 0% 50%)",
                backgroundSize: "24px 24px",
              }}
            >
              <img src={processedImage || selectedImage || logo} alt="After" className="h-64 w-64 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]" />
            </div>
            {/* BEFORE clipped */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                clipPath: `inset(0 ${100 - pos}% 0 0)`,
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.32 0.02 260), oklch(0.18 0.01 260))",
              }}
            >
              <img src={selectedImage || logo} alt="Before" className="h-64 w-64 object-contain opacity-95" />
            </div>

            {/* Divider */}
            <div
              className="absolute inset-y-0 z-10"
              style={{ left: `${pos}%` }}
            >
              <div className="absolute inset-y-0 -translate-x-1/2 w-px bg-white/70" />
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass-strong flex items-center justify-center text-xs">
                ↔
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              aria-label="Reveal slider"
            />

            <span className="absolute top-3 left-3 rounded-full glass px-2.5 py-1 text-[10px] tracking-wide">
              BEFORE
            </span>
            <span className="absolute top-3 right-3 rounded-full bg-white text-black px-2.5 py-1 text-[10px] font-medium tracking-wide">
              AFTER
            </span>
          </div>

          <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-3 px-2">
            <p className="text-xs text-muted-foreground">
              Powered by BG Rem's edge-refinement engine.
            </p>
            <div className="flex items-center gap-2">
              <Uploader
                buttonText="Upload"
                buttonVariant="secondary"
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
                  className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-medium hover:scale-[1.02] transition">
                  <Download className="h-3.5 w-3.5" />
                  Download PNG
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
