import { useState, useRef, useCallback, useEffect } from 'react';
import { Upload, X, Image as ImageIcon, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { saveToHistory } from './History';

interface UploaderProps {
  onImageSelect?: (file: File, imageUrl: string) => void;
  onBackgroundRemoved?: (processedImageUrl: string) => void;
  className?: string;
  buttonText?: string;
  buttonVariant?: 'primary' | 'secondary';
}

export function Uploader({ 
  onImageSelect, 
  onBackgroundRemoved,
  className, 
  buttonText = "Upload an image",
  buttonVariant = "primary"
}: UploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLocalBlob, setIsLocalBlob] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (file.type.startsWith('image/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setProcessedImage(null);
      setIsLocalBlob(false);
      onImageSelect?.(file, url);
    }
  }, [onImageSelect]);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return;
    handleFile(files[0]);
  }, [handleFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handlePaste = useCallback((e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          handleFile(file);
          break;
        }
      }
    }
  }, [handleFile]);

  useEffect(() => {
    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, [handlePaste]);

  const clearSelection = useCallback(() => {
    setSelectedFile(null);
    setProcessedImage(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
  }, [imagePreview]);

  const removeBackground = useCallback(async () => {
    console.log("Remove Background clicked");
    if (!selectedFile) return;
    
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const response = await fetch('https://rawfoundr.app.n8n.cloud/webhook/rem-bg', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.url && selectedFile) {
        setProcessedImage(data.url);
        await saveToHistory(selectedFile, data.url);
        onBackgroundRemoved?.(data.url);
      } else {
        throw new Error('No URL in response');
      }
    } catch (error) {
      console.error('Error removing background:', error);
      alert('Error removing background. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [selectedFile, onBackgroundRemoved]);

  const buttonClasses = buttonVariant === 'primary'
    ? 'group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]'
    : 'group inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs hover:bg-white/10 transition';

  const dropzoneClasses = `${className || ''} relative transition-all duration-200 ${isDragging ? 'bg-white/10 ring-2 ring-white/50' : ''}`;

  return (
    <div
      className={dropzoneClasses}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      {processedImage ? (
        <div className="relative group">
          <img
            src={processedImage}
            alt="Background removed"
            className="max-w-full max-h-96 object-contain rounded-lg"
            style={{
              backgroundImage:
                "repeating-conic-gradient(oklch(0.22 0 0) 0% 25%, oklch(0.18 0 0) 0% 50%)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setProcessedImage(null);
              }}
              className="p-1.5 bg-black/50 hover:bg-black/70 rounded-full text-white"
              title="Revert"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : imagePreview ? (
        <div className="relative group">
          <img
            src={imagePreview}
            alt="Preview"
            className="max-w-full max-h-96 object-contain rounded-lg"
          />
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearSelection();
              }}
              className="p-1.5 bg-black/50 hover:bg-black/70 rounded-full text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <button
              onClick={removeBackground}
              disabled={isProcessing}
              className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {isProcessing ? "Removing background..." : "Remove Background"}
            </button>
          </div>
        </div>
      ) : (
        <button onClick={handleClick} className={buttonClasses}>
          <Upload className={buttonVariant === 'primary' ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
          {buttonText}
        </button>
      )}

      {isDragging && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 rounded-lg border-2 border-dashed border-white/30"
        >
          <div className="text-center">
            <ImageIcon className="mx-auto h-12 w-12 text-white/70 mb-2" />
            <p className="text-white font-medium">Drop image here</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
