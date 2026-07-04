import { useState, useEffect } from 'react';
import { X, Download, Trash2, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface HistoryItem {
  id: string;
  originalUrl: string;
  processedUrl: string;
  timestamp: number;
}

interface HistoryProps {
  onClose: () => void;
  onSelectHistory?: (item: HistoryItem) => void;
}

export function History({ onClose, onSelectHistory }: HistoryProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('bgrem-history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Error loading history:', error);
      }
    }
  }, []);

  // Delete an item from history
  const deleteItem = (id: string) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem('bgrem-history', JSON.stringify(updatedHistory));
  };

  // Clear all history
  const clearAllHistory = () => {
    if (confirm('Are you sure you want to delete all history?')) {
      setHistory([]);
      localStorage.removeItem('bgrem-history');
    }
  };

  // Download processed image
  const downloadImage = async (url: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `bgrem-${Date.now()}.png`;
      link.click();
      URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Error downloading:', error);
      alert('Error downloading image');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-white/10 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl font-bold text-white">History</h2>
            <p className="text-sm text-muted-foreground mt-1">Your background-removed images</p>
          </div>
          <div className="flex items-center gap-3">
            {history.length > 0 && (
              <button
                onClick={clearAllHistory}
                className="flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-full transition-all"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <ImageIcon className="w-10 h-10 text-white/40" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No History Yet</h3>
              <p className="text-muted-foreground max-w-md">
                Once you remove backgrounds from images, they'll appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {history.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
                >
                  {/* Comparison view */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={item.processedUrl}
                      alt="Processed"
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{
                        backgroundImage:
                          "repeating-conic-gradient(oklch(0.22 0 0) 0% 25%, oklch(0.18 0 0) 0% 50%)",
                        backgroundSize: "24px 24px",
                      }}
                    />
                    {/* Original image overlay on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <img
                        src={item.originalUrl}
                        alt="Original"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-xs text-white">
                        Original
                      </div>
                    </div>
                    {/* Timestamp */}
                    <div className="absolute bottom-3 left-3 glass rounded-full px-3 py-1 text-xs text-white/70">
                      {new Date(item.timestamp).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => downloadImage(item.processedUrl)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition-all"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                      {onSelectHistory && (
                        <button
                          onClick={() => onSelectHistory(item)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white text-sm font-medium transition-all"
                        >
                          Use
                        </button>
                      )}
                    </div>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-2 rounded-full text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Helper function to convert file/blob to base64
const fileToBase64 = (file: File | Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Helper function to save item to history
export const saveToHistory = async (
  originalFileOrUrl: File | string,
  processedUrl: string
) => {
  let originalUrl: string;
  
  if (originalFileOrUrl instanceof File) {
    // Convert file to base64 for persistent storage
    originalUrl = await fileToBase64(originalFileOrUrl);
  } else {
    originalUrl = originalFileOrUrl;
  }

  const newItem: HistoryItem = {
    id: crypto.randomUUID(),
    originalUrl,
    processedUrl,
    timestamp: Date.now(),
  };

  const savedHistory = localStorage.getItem('bgrem-history');
  let history: HistoryItem[] = [];
  
  if (savedHistory) {
    try {
      history = JSON.parse(savedHistory);
    } catch {
      // If JSON is invalid, start fresh
    }
  }

  // Add new item to beginning
  history.unshift(newItem);
  
  // Keep only last 50 items to prevent localStorage from getting too big
  if (history.length > 50) {
    history = history.slice(0, 50);
  }

  localStorage.setItem('bgrem-history', JSON.stringify(history));
};
