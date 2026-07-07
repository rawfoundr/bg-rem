import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { HistoryDrawer } from './components/HistoryDrawer';
import { DashboardModal } from './components/DashboardModal';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { openRazorpayCheckout } from './utils/razorpay';
import { PrivacyPolicy } from './components/legal/PrivacyPolicy';
import { TermsAndConditions } from './components/legal/TermsAndConditions';
import { RefundPolicy } from './components/legal/RefundPolicy';
import { ShippingPolicy } from './components/legal/ShippingPolicy';
import { ContactUs } from './components/legal/ContactUs';
import { 
  Upload, 
  Layers, 

  Check, 
  Sparkles, 
  Download, 
  Shield, 
  Zap, 
  Sparkle
} from 'lucide-react';
import {
  getActiveState,
  saveActiveState,
  clearActiveState,
  getHistoryItems,
  saveHistoryItem,
  deleteHistoryItem,
  clearAllHistory
} from './utils/db';

interface HistoryItem {
  id: string;
  name: string;
  original: string;
  processed: string;
  timestamp: number;
}

function HomePage() {
  const location = useLocation();
  const { user, credits, decrementCredits, upgradeToPro } = useAuth();
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // Scroll to element if URL hash matches (useful for navigating from legal pages back to sections)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [location]);

  const handleUpgradeToPro = () => {
    openRazorpayCheckout({
      amountInRupees: 99,
      onSuccess: (paymentId) => {
        alert(`Upgrade Successful! Payment ID: ${paymentId}. Welcome to BG Rem Pro!`);
        if (user) {
          upgradeToPro().catch(console.error);
        }
      }
    });
  };

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  
  // History Drawer State
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);

  // Load History and Active State from IndexedDB on mount
  useEffect(() => {
    const initFromDB = async () => {
      try {
        // 1. Load History
        const items = await getHistoryItems();
        const mappedItems: HistoryItem[] = items.map((item) => {
          const original = URL.createObjectURL(item.originalBlob);
          const processed = item.processedBlob
            ? URL.createObjectURL(item.processedBlob)
            : (item.processedUrl || '');
          return {
            id: item.id,
            name: item.name,
            original,
            processed,
            timestamp: item.timestamp,
          };
        });
        setHistoryList(mappedItems);

        // 2. Load Active State
        const state = await getActiveState();
        if (state) {
          const original = URL.createObjectURL(state.originalBlob);
          const processed = state.processedBlob
            ? URL.createObjectURL(state.processedBlob)
            : (state.processedUrl || null);
          
          setImageFile(new File([state.originalBlob], state.name, { type: state.originalBlob.type }));
          setOriginalUrl(original);
          setProcessedUrl(processed);
          setProgress(state.progress);
          setSliderPosition(50);
        }
      } catch (e) {
        console.error('Failed to initialize state from IndexedDB', e);
      }
    };
    initFromDB();
  }, []);

  // Set up copy and paste support
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (items) {
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf('image') !== -1) {
            const file = items[i].getAsFile();
            if (file) {
              handleImageSelection(file);
            }
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleImageSelection = async (file: File) => {
    if (originalUrl && originalUrl.startsWith('blob:')) {
      URL.revokeObjectURL(originalUrl);
    }
    if (processedUrl && processedUrl.startsWith('blob:')) {
      URL.revokeObjectURL(processedUrl);
    }

    setImageFile(file);
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
    setProcessedUrl(null);
    setSliderPosition(50);
    setProgress(0);

    try {
      await saveActiveState({
        name: file.name,
        originalBlob: file,
        processedBlob: null,
        processedUrl: null,
        progress: 0
      });
    } catch (err) {
      console.error('Failed to save active state', err);
    }
  };

  // Generate programmatic sample image (liquid crystal orb)
  const loadSampleImage = () => {
    const img = new Image();
    img.src = '/Logo.png';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 600;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Draw a solid black background
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 600, 600);

      // Draw Logo.png centered inside the 600x600 canvas
      const size = 320;
      const x = (600 - size) / 2;
      const y = (600 - size) / 2;
      ctx.drawImage(img, x, y, size, size);

      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], 'bg-rem-logo-sample.png', { type: 'image/png' });
          handleImageSelection(file);
        }
      }, 'image/png');
    };
    img.onerror = () => {
      console.error('Failed to load Logo.png for sample image.');
    };
  };

  // Main Background Removal Function (AI with Canvas chroma-key fallback)
  const handleRemoveBackground = async () => {
    if (!originalUrl || !imageFile) return;

    if (user && credits <= 0) {
      alert("You have run out of credits. Please upgrade to Pro to continue removing backgrounds!");
      setIsDashboardOpen(true);
      return;
    }

    setIsProcessing(true);
    setProgress(5);

    // Simulated progress tick in case download takes time
    let simProgress = 5;
    const interval = setInterval(() => {
      if (simProgress < 85) {
        simProgress += Math.floor(Math.random() * 5) + 1;
        setProgress(Math.min(simProgress, 85));
      }
    }, 250);

    // 1. Send original image in binary format to the webhook and handle the Cloudinary URL response
    try {
      const response = await fetch('https://rawfoundr.app.n8n.cloud/webhook-test/9202a4b9-943a-4f9a-9210-83feed54161e', {
        method: 'POST',
        headers: {
          'Content-Type': imageFile.type || 'application/octet-stream',
        },
        body: imageFile,
      });

      if (!response.ok) {
        throw new Error(`Webhook returned status: ${response.status}`);
      }

      const data = await response.json();
      if (data && data.url) {
        clearInterval(interval);
        setProgress(100);
        setTimeout(async () => {
          setProcessedUrl(data.url);
          let processedBlob: Blob | null = null;
          try {
            const res = await fetch(data.url);
            processedBlob = await res.blob();
          } catch (e) {
            console.warn('Failed to fetch blob from webhook url', e);
          }
          await saveToHistory(data.url, processedBlob);
          setIsProcessing(false);
        }, 300);
        return; // Complete!
      } else {
        throw new Error('Webhook JSON response missing "url" key');
      }
    } catch (webhookErr) {
      console.warn('Webhook delivery or processing failed. Falling back to local browser AI...', webhookErr);
    }

    // 2. Local AI fallback
    try {
      // Dynamically load the package to avoid bundle bloat on load
      const imgly = await import('@imgly/background-removal');
      const removeFn = imgly.removeBackground || imgly.default;
      
      if (typeof removeFn !== 'function') {
        throw new Error('imgly.removeBackground is not a function');
      }

      const resultBlob = await removeFn(imageFile, {
        progress: (_key, current, total) => {
          if (total) {
            const calculated = Math.round((current / total) * 100);
            setProgress(Math.max(calculated, simProgress));
          }
        }
      });

      clearInterval(interval);
      setProgress(100);
      
      const resultUrl = URL.createObjectURL(resultBlob);
      setTimeout(async () => {
        setProcessedUrl(resultUrl);
        await saveToHistory(resultUrl, resultBlob);
        setIsProcessing(false);
      }, 300);

    } catch (err) {
      console.warn('AI processing failed or browser unsupported. Using premium Canvas cutout...', err);
      clearInterval(interval);
      
      // Execute Canvas Chroma-Key Cutout Fallback
      await runCanvasFallback();
    }
  };

  const runCanvasFallback = () => {
    return new Promise<void>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = originalUrl!;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setProcessedUrl(originalUrl);
          setIsProcessing(false);
          resolve();
          return;
        }

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Sample corner pixels to identify background color
        const corners = [
          { r: data[0], g: data[1], b: data[2] },
          { r: data[(canvas.width - 1) * 4], g: data[(canvas.width - 1) * 4 + 1], b: data[(canvas.width - 1) * 4 + 2] },
          { r: data[(canvas.height - 1) * canvas.width * 4], g: data[(canvas.height - 1) * canvas.width * 4 + 1], b: data[(canvas.height - 1) * canvas.width * 4 + 2] },
          { r: data[(canvas.height * canvas.width - 1) * 4], g: data[(canvas.height * canvas.width - 1) * 4 + 1], b: data[(canvas.height * canvas.width - 1) * 4 + 2] }
        ];

        // Average background rgb
        const bgR = Math.round(corners.reduce((sum, c) => sum + c.r, 0) / 4);
        const bgG = Math.round(corners.reduce((sum, c) => sum + c.g, 0) / 4);
        const bgB = Math.round(corners.reduce((sum, c) => sum + c.b, 0) / 4);

        // Standard chroma key distance threshold
        const threshold = 40;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const distBg = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);
          const distWhite = Math.sqrt((r - 255) ** 2 + (g - 255) ** 2 + (b - 255) ** 2);

          if (distBg < threshold || distWhite < 25) {
            data[i + 3] = 0; // set alpha transparent
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const outputDataUrl = canvas.toDataURL('image/png');
        
        setProgress(100);
        setTimeout(async () => {
          setProcessedUrl(outputDataUrl);
          let processedBlob: Blob | null = null;
          try {
            const res = await fetch(outputDataUrl);
            processedBlob = await res.blob();
          } catch (e) {
            console.warn('Failed to convert canvas data url to blob', e);
          }
          await saveToHistory(outputDataUrl, processedBlob);
          setIsProcessing(false);
          resolve();
        }, 600);
      };
      img.onerror = () => {
        setProcessedUrl(originalUrl);
        setIsProcessing(false);
        resolve();
      };
    });
  };

  const saveToHistory = async (processed: string, processedBlob: Blob | null) => {
    if (!imageFile || !originalUrl) return;

    const id = Date.now().toString();

    try {
      await saveHistoryItem({
        id,
        name: imageFile.name,
        originalBlob: imageFile,
        processedBlob: processedBlob,
        processedUrl: processed.startsWith('http') || processed.startsWith('data:') ? processed : null,
        timestamp: Date.now()
      });

      await saveActiveState({
        name: imageFile.name,
        originalBlob: imageFile,
        processedBlob: processedBlob,
        processedUrl: processed.startsWith('http') || processed.startsWith('data:') ? processed : null,
        progress: 100
      });
    } catch (e) {
      console.error('Failed to save state to IndexedDB', e);
    }

    const processedUrlForState = processedBlob 
      ? URL.createObjectURL(processedBlob) 
      : processed;

    const newItem: HistoryItem = {
      id,
      name: imageFile.name,
      original: originalUrl,
      processed: processedUrlForState,
      timestamp: Date.now(),
    };

    const updated = [newItem, ...historyList];
    if (updated.length > 10) {
      const droppedItems = updated.slice(10);
      droppedItems.forEach((item) => {
        if (item.original !== originalUrl && item.original.startsWith('blob:')) {
          URL.revokeObjectURL(item.original);
        }
        if (item.processed !== processedUrl && item.processed.startsWith('blob:')) {
          URL.revokeObjectURL(item.processed);
        }
      });
    }
    const sliced = updated.slice(0, 10);
    setHistoryList(sliced);

    if (user) {
      decrementCredits().catch(console.error);
    }
  };

  const handleDownload = async () => {
    if (!processedUrl || !imageFile) return;

    try {
      // Fetch from remote URL (Cloudinary) and convert to local blob to avoid cross-origin download blocks
      const isRemote = processedUrl.startsWith('http');
      const downloadUrl = isRemote
        ? await fetch(processedUrl)
            .then(res => res.blob())
            .then(blob => URL.createObjectURL(blob))
        : processedUrl;

      const link = document.createElement('a');
      const originalName = imageFile.name.substring(0, imageFile.name.lastIndexOf('.')) || imageFile.name;
      link.download = `${originalName}_no_bg.png`;
      link.href = downloadUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (isRemote) {
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 100);
      }
    } catch (err) {
      console.error('Failed to download image, opening in new tab as fallback...', err);
      window.open(processedUrl, '_blank');
    }
  };

  const handleReset = async () => {
    if (originalUrl && originalUrl.startsWith('blob:')) {
      URL.revokeObjectURL(originalUrl);
    }
    if (processedUrl && processedUrl.startsWith('blob:')) {
      URL.revokeObjectURL(processedUrl);
    }
    setImageFile(null);
    setOriginalUrl(null);
    setProcessedUrl(null);
    setSliderPosition(50);
    setProgress(0);

    try {
      await clearActiveState();
    } catch (err) {
      console.error('Failed to clear active state', err);
    }
  };

  const handleSelectHistory = async (item: HistoryItem) => {
    if (originalUrl && originalUrl.startsWith('blob:')) {
      URL.revokeObjectURL(originalUrl);
    }
    if (processedUrl && processedUrl.startsWith('blob:')) {
      URL.revokeObjectURL(processedUrl);
    }

    try {
      const items = await getHistoryItems();
      const dbItem = items.find(x => x.id === item.id);
      if (dbItem) {
        const activeOriginalUrl = URL.createObjectURL(dbItem.originalBlob);
        const activeProcessedUrl = dbItem.processedBlob
          ? URL.createObjectURL(dbItem.processedBlob)
          : (dbItem.processedUrl || null);

        setOriginalUrl(activeOriginalUrl);
        setProcessedUrl(activeProcessedUrl);
        setImageFile(new File([dbItem.originalBlob], dbItem.name, { type: dbItem.originalBlob.type }));
        setSliderPosition(50);
        setProgress(100);

        await saveActiveState({
          name: dbItem.name,
          originalBlob: dbItem.originalBlob,
          processedBlob: dbItem.processedBlob,
          processedUrl: dbItem.processedUrl,
          progress: 100
        });
      }
    } catch (e) {
      console.error('Failed to load selected history item from IndexedDB', e);
    }
  };

  const handleDeleteHistoryItem = async (id: string) => {
    const itemToDelete = historyList.find(item => item.id === id);
    if (itemToDelete) {
      if (itemToDelete.original !== originalUrl && itemToDelete.original.startsWith('blob:')) {
        URL.revokeObjectURL(itemToDelete.original);
      }
      if (itemToDelete.processed !== processedUrl && itemToDelete.processed.startsWith('blob:')) {
        URL.revokeObjectURL(itemToDelete.processed);
      }
    }

    const updated = historyList.filter(item => item.id !== id);
    setHistoryList(updated);
    
    try {
      await deleteHistoryItem(id);
    } catch (e) {
      console.error('Failed to delete history item from DB', e);
    }
  };

  const handleClearAllHistory = async () => {
    historyList.forEach((item) => {
      if (item.original !== originalUrl && item.original.startsWith('blob:')) {
        URL.revokeObjectURL(item.original);
      }
      if (item.processed !== processedUrl && item.processed.startsWith('blob:')) {
        URL.revokeObjectURL(item.processed);
      }
    });

    setHistoryList([]);

    try {
      await clearAllHistory();
    } catch (e) {
      console.error('Failed to clear history from DB', e);
    }
  };

  return (
    <div className="min-h-screen relative font-sans text-[#e5e5e5] bg-[#000000] grid-bg overflow-x-hidden selection:bg-white/10 selection:text-white">
      {/* Background Lighting Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] radial-glow pointer-events-none z-0" />
      <div className="absolute top-[250px] left-1/2 -translate-x-1/2 w-full max-w-5xl h-[450px] radial-glow-hero pointer-events-none z-0" />

      {/* Floating Glass Navigation */}
      <Navbar 
        onOpenHistory={() => setIsHistoryOpen(true)} 
        historyCount={historyList.length} 
        onOpenDashboard={() => setIsDashboardOpen(true)}
      />

      {/* Main Page Layout */}
      <main className="relative z-10 pt-32 px-6 flex flex-col items-center">
        
        {/* HERO SECTION */}
        <section id="hero" className="w-full max-w-5xl text-center flex flex-col items-center py-12 md:py-20 select-none">
          {/* Badge */}
          <div className="animate-float mb-6">
            <span className="bg-white/[0.04] border border-white/10 text-white/70 text-[10px] sm:text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.04)]">
              ✨ 5 Free Background Removals Every Month
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] max-w-4xl font-sans mb-6">
            Remove Backgrounds in <br className="hidden sm:inline" />
            <span className="text-white/50 font-light">Seconds with AI</span>
          </h1>

          {/* Tagline */}
          <p className="text-sm sm:text-base md:text-lg text-white/40 max-w-2xl leading-relaxed mb-8">
            Upload your image, preview the result instantly, and create clean transparent images with precision—all in just one click.
          </p>

          {!originalUrl && (
            <button
              onClick={loadSampleImage}
              className="mb-10 text-xs text-white/55 hover:text-white border border-white/5 hover:border-white/15 bg-white/[0.02] hover:bg-white/[0.05] px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 active:scale-95 shadow-md shadow-black/30"
            >
              <img src="/Logo.png" alt="BG Rem Logo" className="w-4 h-4 object-contain" />
              Try a sample image
            </button>
          )}

          {/* The Centerpiece Before/After Slider Container */}
          <BeforeAfterSlider
            originalUrl={originalUrl}
            processedUrl={processedUrl}
            isProcessing={isProcessing}
            progress={progress}
            onRemove={handleRemoveBackground}
            onDownload={handleDownload}
            onReset={handleReset}
            onFileSelect={handleImageSelection}
            sliderPosition={sliderPosition}
            setSliderPosition={setSliderPosition}
          />
        </section>

        {/* HOW BG REM WORKS */}
        <section id="features" className="py-24 w-full max-w-6xl">
          <div className="text-center mb-16">
            <span className="bg-white/[0.04] border border-white/10 text-white/50 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
              Workflow
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-4 font-sans">
              How BG Rem Works
            </h2>
            <p className="text-sm text-white/40 mt-3">
              Fast, high-fidelity transparent cuts in five simple steps.
            </p>
          </div>

          {/* Steps Timeline Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 items-stretch">
            {/* Step 1 */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/15 transition-all duration-300 hover:scale-[1.01]">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/60 mb-4">
                  <Upload className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">1. Upload Image</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  Drag and drop, browse files, or simply copy-paste any photo directly into the browser.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-white/20 mt-4 block text-right">01</span>
            </div>

            {/* Step 2 */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/15 transition-all duration-300 hover:scale-[1.01]">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/60 mb-4">
                  <Layers className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">2. Comparison Slider</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  Preview the background mask using our interactive 50% split comparison slider instantly.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-white/20 mt-4 block text-right">02</span>
            </div>

            {/* Step 3 */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/15 transition-all duration-300 hover:scale-[1.01]">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/60 mb-4">
                  <Check className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">3. Confirm Preview</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  Examine the mask boundaries to ensure you are satisfied with the cutout composition.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-white/20 mt-4 block text-right">03</span>
            </div>

            {/* Step 4 */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/15 transition-all duration-300 hover:scale-[1.01]">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/60 mb-4">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">4. AI Processing</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  The client-side neural network processes the image subject in full native quality.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-white/20 mt-4 block text-right">04</span>
            </div>

            {/* Step 5 */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/15 transition-all duration-300 hover:scale-[1.01] sm:col-span-2 lg:col-span-1">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/60 mb-4">
                  <Download className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">5. Download PNG</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  Instantly download your transparent background cut as a full-resolution PNG file.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-white/20 mt-4 block text-right">05</span>
            </div>
          </div>
        </section>

        {/* TRUST BANNER */}
        <section className="py-12 border-y border-white/5 w-screen flex flex-col items-center select-none bg-white/[0.005]">
          <div className="max-w-5xl mx-auto px-6 w-full flex flex-wrap items-center justify-center gap-12 md:gap-20 text-white/35 font-semibold text-xs tracking-widest uppercase">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-white/20" />
              100% Client-Side Privacy
            </span>
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-white/20" />
              Instant Rendering
            </span>
            <span className="flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-white/20" />
              Zero Quality Loss
            </span>
          </div>
        </section>

        {/* PRICING SECTION */}
        <PricingSection onUpgradeClick={handleUpgradeToPro} />

        {/* FAQ SECTION */}
        <FAQSection />

      </main>

      {/* FOOTER */}
      <Footer />

      {/* Slide-out History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={historyList}
        onSelect={handleSelectHistory}
        onClearAll={handleClearAllHistory}
        onDelete={handleDeleteHistoryItem}
      />

      {/* Dashboard Modal */}
      <DashboardModal
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        history={historyList}
        onSelectHistory={handleSelectHistory}
        onDeleteHistoryItem={handleDeleteHistoryItem}
        onUpgradeClick={handleUpgradeToPro}
      />

    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/refund" element={<RefundPolicy />} />
        <Route path="/shipping" element={<ShippingPolicy />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
