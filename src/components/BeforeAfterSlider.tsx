import React, { useRef, useState } from 'react';
import { Download, Sparkles, RefreshCw, ArrowLeftRight, Upload } from 'lucide-react';

interface BeforeAfterSliderProps {
  originalUrl: string | null;
  processedUrl: string | null;
  isProcessing: boolean;
  progress: number;
  onRemove: () => void;
  onDownload: () => void;
  onReset: () => void;
  onFileSelect: (file: File) => void;
  sliderPosition: number;
  setSliderPosition: (pos: number) => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  originalUrl,
  processedUrl,
  isProcessing,
  progress,
  onRemove,
  onDownload,
  onReset,
  onFileSelect,
  sliderPosition,
  setSliderPosition,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const triggerFileBrowser = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div
      id="hero-preview"
      className="w-full max-w-4xl mx-auto"
      onDragOver={originalUrl ? undefined : handleDragOver}
      onDragLeave={originalUrl ? undefined : handleDragLeave}
      onDrop={originalUrl ? undefined : handleDrop}
    >
      {/* Interactive Canvas/Slider Area */}
      <div 
        ref={containerRef}
        className={`relative w-full aspect-[4/3] md:aspect-[16/10] max-h-[480px] rounded-3xl overflow-hidden liquid-glass transition-all duration-300 ${
          isDragging ? 'border-white/30 bg-white/[0.05] scale-[1.01]' : 'border-white/10'
        } ${!originalUrl ? 'cursor-pointer' : ''}`}
        onClick={!originalUrl ? triggerFileBrowser : undefined}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {/* 1. Placeholder State (No Image) */}
        {!originalUrl && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center group">
            {/* Soft decorative background glow */}
            <div className="absolute w-[280px] h-[280px] bg-white/[0.02] blur-3xl rounded-full pointer-events-none" />
            
            {/* Centered Logo */}
            <div className="relative mb-6 transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-1">
              <div className="absolute inset-0 bg-white/10 blur-xl rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
              <img
                src="/Logo.png"
                alt="BG Rem Placeholder Logo"
                className="w-24 h-24 object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
              />
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                triggerFileBrowser();
              }}
              className="px-5 py-2.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-semibold text-white/80 hover:text-white transition-all duration-200 shadow-md shadow-black/35 flex items-center gap-2 active:scale-95 glass-shimmer mb-5"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Your Image
            </button>
            <p className="text-xs sm:text-sm text-white/55 mb-1 max-w-sm">
              Drag and Drop or Copy Paste
            </p>
            <p className="text-[10px] sm:text-xs text-white/30 max-w-xs">
              Supports PNG, JPG, JPEG, and WebP (Ctrl+V supported)
            </p>
          </div>
        )}

        {/* 2. Slider State (Image Uploaded) */}
        {originalUrl && (
          <div className="absolute inset-0 w-full h-full select-none select-none">
            {/* Checkerboard Pattern for transparent result */}
            <div className="absolute inset-0 w-full h-full checkerboard" />

            {/* Left Layer: Original Image (Shows when slider is on the right) */}
            <div 
              className="absolute inset-0 w-full h-full flex items-center justify-center p-4 md:p-8 bg-black/20"
              style={{
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
              }}
            >
              <img
                src={originalUrl}
                alt="Original"
                className="max-w-full max-h-full w-auto h-auto object-contain pointer-events-none filter drop-shadow-2xl"
              />
            </div>

            {/* Right Layer: Processed/Overlay Image (Shows on the right of the slider divider) */}
            {/* If processedUrl exists, it renders it with clipping. Otherwise, it renders original with a scanning/blueprint filter */}
            <div 
              className="absolute inset-0 w-full h-full flex items-center justify-center p-4 md:p-8 bg-black/20"
              style={{
                clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)`,
              }}
            >
              {processedUrl ? (
                <img
                  src={processedUrl}
                  alt="Processed"
                  className="max-w-full max-h-full w-auto h-auto object-contain pointer-events-none filter drop-shadow-2xl"
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={originalUrl}
                    alt="Original Scanning"
                    className="max-w-full max-h-full w-auto h-auto object-contain pointer-events-none filter opacity-30 invert brightness-100"
                  />
                  {/* High-tech overlay text */}
                  <div className="absolute text-[10px] font-mono text-white/30 tracking-widest uppercase bottom-4 right-4">
                    [Ready to Segments]
                  </div>
                </div>
              )}
            </div>

            {/* Labels overlay */}
            <div className="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-white/50 tracking-wider uppercase">
              Original
            </div>
            <div className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-white/50 tracking-wider uppercase">
              {processedUrl ? 'AI Cutout' : 'Mask Preview'}
            </div>

            {/* Processing Laser Scan Line */}
            {isProcessing && (
              <div 
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/80 to-transparent shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-scan z-10 pointer-events-none"
              />
            )}

            {/* Slider Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white/40 shadow-[0_0_8px_rgba(255,255,255,0.5)] z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Slider Center Frosted Handle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/80 border border-white/30 backdrop-blur-md flex items-center justify-center shadow-lg shadow-black/80 pointer-events-auto">
                <ArrowLeftRight className="w-4 h-4 text-white/70" />
              </div>
            </div>

            {/* Invisible Range Input spanning the entire container for drag handling */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              style={{ pointerEvents: isProcessing ? 'none' : 'auto' }}
            />
          </div>
        )}
      </div>

      {/* Interactive Controls & Progress Indicators */}
      {originalUrl && (
        <div className="mt-6 flex flex-col items-center gap-4">
          {/* Progress Bar (Visible only when processing) */}
          {isProcessing && (
            <div className="w-full max-w-md bg-white/[0.04] border border-white/10 rounded-full h-5 p-0.5 overflow-hidden backdrop-blur-md relative flex items-center justify-center">
              <div
                className="absolute left-0 top-0 bottom-0 bg-white/20 rounded-full transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                style={{ width: `${progress}%` }}
              />
              <span className="text-[10px] font-mono font-bold tracking-widest text-white/75 relative z-10 uppercase">
                AI Segmentation {progress}%
              </span>
            </div>
          )}

          {/* Button Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 w-full">
            <button
              onClick={onReset}
              disabled={isProcessing}
              className="px-5 py-2.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-white/70 hover:text-white font-medium text-sm transition-all duration-200 flex items-center gap-2 active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
            >
              <RefreshCw className="w-4 h-4" />
              Reset Image
            </button>

            <button
              onClick={onRemove}
              disabled={isProcessing || !!processedUrl}
              className="px-6 py-2.5 rounded-full bg-white hover:bg-white/90 text-black font-semibold text-sm transition-all duration-200 flex items-center gap-2 active:scale-95 shadow-[0_4px_20px_rgba(255,255,255,0.15)] disabled:opacity-40 disabled:pointer-events-none glass-shimmer"
            >
              <Sparkles className="w-4 h-4 fill-black/10" />
              {processedUrl ? 'Background Removed' : 'Remove Background'}
            </button>

            <button
              onClick={onDownload}
              disabled={!processedUrl || isProcessing}
              className="px-6 py-2.5 rounded-full border border-white/15 hover:border-white/30 bg-white/[0.06] hover:bg-white/[0.1] text-white font-semibold text-sm transition-all duration-200 flex items-center gap-2 active:scale-95 disabled:opacity-30 disabled:pointer-events-none shadow-md shadow-black/40"
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
