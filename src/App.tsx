import React, { useState } from 'react';
import { Search, ExternalLink, Loader2, Package, Globe, AlertCircle, Cpu, Hash, ShoppingCart, Zap, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { searchComponentPrice, type ComparisonResponse } from './services/geminiService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [partNumber, setPartNumber] = useState('');
  const [quantityInput, setQuantityInput] = useState<string>('1');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ComparisonResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partNumber.trim()) return;

    const qty = parseInt(quantityInput) || 1;
    setLoading(true);
    setError(null);
    try {
      const data = await searchComponentPrice(partNumber, qty);
      setResults(data);
    } catch (err) {
      setError('Errore di sistema. Verifica la connessione o riprova.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#E2E8F0] font-sans selection:bg-[#3B82F6] selection:text-white relative overflow-hidden">
      {/* Modern Hardware Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>
      
      {/* Header / Control Panel */}
      <header className="border-b border-white/10 p-6 relative z-10 bg-[#161B22]/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20">
                <Cpu size={28} className="text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#161B22] animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                CircuitPrice <span className="text-blue-400 font-mono text-sm bg-blue-400/10 px-2 py-0.5 rounded border border-blue-400/20">PRO</span>
              </h1>
              <p className="text-[10px] opacity-50 uppercase tracking-[0.2em] font-medium">Precision Component Sourcing</p>
            </div>
          </div>
          
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-stretch gap-3 w-full lg:max-w-3xl">
            <div className="relative flex-1 group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-blue-400 transition-colors">
                <Hash size={18} />
              </div>
              <input
                type="text"
                value={partNumber}
                onChange={(e) => setPartNumber(e.target.value)}
                placeholder="PART NUMBER (e.g. ESP32-S3)"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-white/20 uppercase font-mono"
              />
            </div>

            <div className="relative w-full sm:w-32 group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-blue-400 transition-colors">
                <ShoppingCart size={18} />
              </div>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={quantityInput}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '' || /^[0-9\b]+$/.test(val)) {
                    setQuantityInput(val);
                  }
                }}
                placeholder="QTY"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-white/20 font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !partNumber.trim()}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <><Zap size={18} /> ANALYZE</>}
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 relative z-10">
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl mb-8 text-sm"
            >
              <AlertCircle size={18} />
              <p>System Alert: {error}</p>
            </motion.div>
          )}

          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-8"
            >
              <div className="relative">
                <div className="w-20 h-20 border-4 border-white/5 rounded-full"></div>
                <div className="absolute inset-0 w-20 h-20 border-t-4 border-blue-500 rounded-full animate-spin"></div>
                <Layers className="absolute inset-0 m-auto text-blue-400 animate-pulse" size={28} />
              </div>
              <div className="text-center space-y-3">
                <p className="text-xs tracking-[0.4em] uppercase font-bold text-white/40">Aggregating Global Inventory</p>
                <div className="flex gap-1.5 justify-center">
                  {[0, 1, 2].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1.5 h-1.5 rounded-full bg-blue-500"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : results ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Results Table */}
              <div className="bg-[#161B22]/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
                <div className="grid grid-cols-5 bg-white/5 border-b border-white/10 p-5 text-[10px] font-bold uppercase tracking-widest text-white/40">
                  <div>Distributor</div>
                  <div>Unit Price</div>
                  <div>Total Cost</div>
                  <div>Inventory Status</div>
                  <div className="text-right">Action</div>
                </div>
                
                <div className="divide-y divide-white/5">
                  {results.results.map((res, idx) => (
                    <div 
                      key={idx} 
                      className={cn(
                        "grid grid-cols-5 p-6 items-center transition-all hover:bg-white/[0.02] group",
                        res.site === results.cheapestSite && "bg-blue-500/[0.03]"
                      )}
                    >
                      <div className="font-semibold flex items-center gap-3">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          res.site === results.cheapestSite ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : "bg-white/10"
                        )} />
                        <span className="text-white/90">{res.site}</span>
                        {res.site === results.cheapestSite && (
                          <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">BEST PRICE</span>
                        )}
                      </div>
                      <div className="text-base font-mono font-medium text-blue-400">
                        {res.price}
                      </div>
                      <div className="text-lg font-mono font-bold text-white">
                        {res.totalPrice || '-'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <Package size={14} className="opacity-40" />
                        {res.availability}
                      </div>
                      <div className="text-right">
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[10px] font-bold bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg transition-all uppercase tracking-tight text-white/80"
                        >
                          View Details <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-white/30 uppercase tracking-widest px-2">
                <p>Scan for: <span className="text-white/60">{partNumber}</span> • Quantity: <span className="text-white/60">{quantityInput}</span></p>
                <p>Region: Italy (EUR)</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-40 flex flex-col items-center justify-center text-center"
            >
              <div className="relative mb-10">
                <div className="absolute inset-0 blur-3xl bg-blue-500/10 rounded-full"></div>
                <div className="p-8 bg-white/5 rounded-3xl border border-white/10 relative">
                  <Cpu size={64} strokeWidth={1} className="text-white/20" />
                </div>
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">Ready for Analysis</h2>
              <p className="text-sm text-white/40 max-w-xs leading-relaxed">
                Enter a valid manufacturer part number and required quantity to begin system-wide price aggregation.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-10 text-center relative z-10">
        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6"></div>
        <p className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-medium">
          Secure Cloud Processing • Real-time API Sync • v2.1.0
        </p>
      </footer>
    </div>
  );
}

