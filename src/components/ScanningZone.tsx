import React, { useState, useRef } from 'react';
import { Camera, Upload, Image as ImageIcon, X, Loader2, Sparkles, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface ScanningZoneProps {
  onAnalyze: (image: string) => void;
  isAnalyzing: boolean;
}

export const ScanningZone: React.FC<ScanningZoneProps> = ({ onAnalyze, isAnalyzing }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        setShowOptions(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const handleAnalyze = () => {
    if (preview) {
      const base64Content = preview.split(',')[1];
      onAnalyze(base64Content);
    } else if (searchQuery.trim()) {
      // For now, if it's text-only, we could potentially handle it differently
      // but the core request was the UI change. 
      // We'll treat text as a query if no image is present.
      console.log('Classifying search query:', searchQuery);
    }
  };

  return (
    <div id="scan" className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black text-neutral-900 mb-4 tracking-tighter"
        >
          Identify Anything.
        </motion.h2>
        <p className="text-neutral-500 font-bold">Search for objects or use visual intelligence to track your impact.</p>
      </div>

      <div className="relative z-20">
        <div className={cn(
          "bg-white border-2 border-emerald-200/50 rounded-[2.5rem] p-2 flex items-center gap-2 shadow-2xl shadow-black/10 transition-all duration-500",
          isAnalyzing && "opacity-50 pointer-events-none scale-[0.98]"
        )}>
          {/* Search Icon */}
          <div className="pl-6 text-emerald-800/20">
            <Search size={20} strokeWidth={3} />
          </div>

          {/* Text Input */}
          <input 
            type="text"
            placeholder="Search object or class..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none py-4 text-sm font-black text-amber-900/70 placeholder:text-amber-900/30 tracking-tight"
          />

          {/* Camera Dropdown Trigger */}
          <div className="relative">
            <button 
              onClick={() => setShowOptions(!showOptions)}
              className={cn(
                "flex items-center gap-2 p-3 rounded-[1.5rem] transition-all",
                preview ? "bg-emerald-500/20 text-emerald-700" : "hover:bg-white/40 text-emerald-800/40 hover:text-emerald-900"
              )}
            >
              <Camera size={20} strokeWidth={2.5} />
              <ChevronDown size={14} className={cn("transition-transform", showOptions && "rotate-180")} />
            </button>

            <AnimatePresence>
              {showOptions && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowOptions(false)}
                  />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-4 w-64 bg-white/60 backdrop-blur-3xl rounded-3xl border border-white/50 shadow-2xl shadow-black/10 overflow-hidden z-20 p-2"
                  >
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full flex items-center gap-3 p-4 hover:bg-white/40 rounded-2xl transition-colors text-left group"
                    >
                      <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-700 group-hover:scale-110 transition-transform border border-blue-500/10">
                        <Upload size={18} />
                      </div>
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-neutral-900">Local Device</p>
                        <p className="text-[9px] font-bold text-neutral-500">Upload JPG/PNG</p>
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => cameraInputRef.current?.click()}
                      className="w-full flex items-center gap-3 p-4 hover:bg-white/40 rounded-2xl transition-colors text-left group"
                    >
                      <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-700 group-hover:scale-110 transition-transform border border-emerald-500/10">
                        <Camera size={18} />
                      </div>
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-neutral-900">Live Camera</p>
                        <p className="text-[9px] font-bold text-neutral-500">Capture Instantly</p>
                      </div>
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Classify Button */}
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || (!preview && !searchQuery.trim())}
            className={cn(
              "px-8 py-4 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.2em] transition-all flex items-center gap-3 shadow-xl",
              isAnalyzing 
                ? "bg-black/10 text-neutral-400 cursor-not-allowed" 
                : (preview || searchQuery.trim())
                  ? "bg-[#16A34A] text-white hover:bg-black shadow-green-900/20 active:scale-95" 
                  : "bg-black/20 text-neutral-500 cursor-not-allowed"
            )}
          >
            {isAnalyzing ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Sparkles size={16} />
            )}
            Classify
          </button>
        </div>

        {/* Preview Popover */}
        <AnimatePresence>
          {preview && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-48 aspect-video bg-white/60 backdrop-blur-xl p-2 rounded-2xl shadow-2xl border border-white/50 z-10"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden group">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  onClick={clearPreview}
                  className="absolute top-1 right-1 w-6 h-6 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur hover:bg-black transition-colors"
                >
                  <X size={14} />
                </button>
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-green-500/20 backdrop-blur-[1px] flex items-center justify-center">
                    <div className="w-full h-1 bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.8)] animate-scan absolute top-0" />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/*"
      />
      <input 
        type="file" 
        ref={cameraInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/*" 
        capture="environment"
      />
    </div>
  );
};
