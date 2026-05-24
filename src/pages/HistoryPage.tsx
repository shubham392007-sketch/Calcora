import React from 'react';
import { useCalculatorStore } from '../store/useCalculatorStore';
import GlassCard from '../components/ui/GlassCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function HistoryPage() {
  const { history, toggleFavorite, clearHistory, loadHistoryItem } = useCalculatorStore();
  const navigate = useNavigate();

  const handleLoad = (expression: string) => {
    loadHistoryItem(expression);
    navigate('/app/calculator');
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-medium tracking-tight mb-2">History</h1>
          <p className="text-[var(--text-secondary)]">Your past calculations.</p>
        </div>
        
        {history.length > 0 && (
          <button 
            onClick={clearHistory}
            className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        )}
      </div>

      <div className="flex-1 overflow-auto pr-2 scrollbar-hide space-y-4 pb-20">
        <AnimatePresence>
          {history.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-center py-20 text-[var(--text-secondary)]"
            >
              No calculations yet.
            </motion.div>
          ) : (
            history.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-[var(--accent)]/30 transition-colors">
                  <button 
                    onClick={() => handleLoad(item.expression)}
                    className="flex-1 text-left"
                  >
                    <p className="text-sm text-[var(--text-secondary)] mb-1 font-mono">
                      {item.expression} =
                    </p>
                    <p className="text-2xl font-mono font-medium text-[var(--text-primary)]">
                      {item.result}
                    </p>
                  </button>
                  
                  <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)]">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline-block">
                      {new Date(item.timestamp).toLocaleString()}
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
                      className={cn("p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors", item.favorite ? "text-yellow-500" : "text-[var(--text-secondary)]")}
                    >
                      <Star size={18} fill={item.favorite ? "currentColor" : "none"} />
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
