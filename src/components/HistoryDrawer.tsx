import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Calendar, FileImage, Image as ImageIcon } from 'lucide-react';

interface HistoryItem {
  id: string;
  name: string;
  original: string;
  processed: string;
  timestamp: number;
}

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClearAll: () => void;
  onDelete: (id: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelect,
  onClearAll,
  onDelete,
}) => {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full sm:w-[440px] bg-black/85 border-l border-white/10 backdrop-blur-2xl p-6 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div>
                <h3 className="text-lg font-semibold text-white">Image History</h3>
                <p className="text-xs text-white/50">Your recently processed images</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content List */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
              {history.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center p-6 border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
                  <ImageIcon className="w-8 h-8 text-white/20 mb-3" />
                  <p className="text-sm font-medium text-white/60">No history yet</p>
                  <p className="text-xs text-white/40 mt-1 max-w-[200px]">
                    Process your first image and it will show up here.
                  </p>
                </div>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    className="group relative border border-white/10 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] p-3 transition-all duration-300 flex gap-4 overflow-hidden"
                  >
                    {/* Visual Preview (Before/After split visual) */}
                    <div
                      onClick={() => {
                        onSelect(item);
                        onClose();
                      }}
                      className="relative w-20 h-20 rounded-xl overflow-hidden border border-white/10 checkerboard cursor-pointer flex-shrink-0"
                    >
                      <img
                        src={item.processed}
                        alt="result"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Metadata */}
                    <div
                      onClick={() => {
                        onSelect(item);
                        onClose();
                      }}
                      className="flex-1 min-w-0 cursor-pointer flex flex-col justify-between py-0.5"
                    >
                      <div>
                        <h4 className="text-sm font-medium text-white truncate pr-6 group-hover:text-white/90 transition-colors">
                          {item.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[11px] text-white/40 mt-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{formatDate(item.timestamp)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-white/45 font-mono">
                        <FileImage className="w-3.5 h-3.5" />
                        <span>HD transparent.png</span>
                      </div>
                    </div>

                    {/* Individual delete */}
                    <button
                      onClick={() => onDelete(item.id)}
                      className="absolute top-3 right-3 p-1.5 text-white/40 hover:text-red-400 rounded-lg hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all duration-200"
                      title="Delete from history"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer actions */}
            {history.length > 0 && (
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-white/40">
                  {history.length} {history.length === 1 ? 'image' : 'images'} stored locally
                </span>
                <button
                  onClick={onClearAll}
                  className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] px-3.5 py-2 rounded-xl transition-all duration-200"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear All
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
