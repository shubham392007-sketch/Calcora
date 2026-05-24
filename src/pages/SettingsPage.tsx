import React from 'react';
import { useThemeStore } from '../store/useThemeStore';
import GlassCard from '../components/ui/GlassCard';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { Check, Moon, Sun } from 'lucide-react';

export default function SettingsPage() {
  const { theme, isDark, animationsEnabled, setTheme, toggleDarkMode, toggleAnimations } = useThemeStore();

  const themes = [
    { id: 'sage', color: '#65725e', name: 'Sage' },
    { id: 'clay', color: '#d45924', name: 'Clay' },
    { id: 'ivory', color: '#e6dfd1', name: 'Ivory' },
    { id: 'olive', color: '#5b6343', name: 'Olive' },
    { id: 'frost', color: '#8aa3a3', name: 'Frost' },
    { id: 'midnight', color: '#2a313d', name: 'Midnight' },
  ] as const;

  return (
    <div className="p-8 max-w-4xl mx-auto h-full overflow-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-20">
        
        <div>
          <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Settings</h1>
          <p className="text-[var(--text-secondary)]">Customize your workspace experience.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard className="p-6 space-y-6">
            <h2 className="text-xl font-medium font-display">Appearance</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Color Theme</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={cn(
                      "flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 gap-2",
                      theme === t.id ? "border-[var(--accent)] bg-[var(--accent-light)]" : "border-[var(--border-color)] hover:border-[var(--accent)]/30 bg-[var(--calc-bg)]"
                    )}
                  >
                    <div className="w-8 h-8 rounded-full shadow-sm flex items-center justify-center" style={{ backgroundColor: t.color }}>
                      {theme === t.id && <Check size={16} className={['ivory', 'frost'].includes(t.id) ? 'text-black' : 'text-white'} />}
                    </div>
                    <span className="text-xs font-medium">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-[var(--text-secondary)]">Switch between light and dark themes</p>
              </div>
              <button 
                onClick={toggleDarkMode}
                className="w-14 h-8 rounded-full bg-[var(--border-color)] p-1 relative flex items-center transition-colors"
              >
                <div className={cn("w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center transition-transform", isDark ? "translate-x-6 bg-[var(--accent)] text-white" : "")}>
                  {isDark ? <Moon size={14} /> : <Sun size={14} className="text-[var(--text-primary)]" />}
                </div>
              </button>
            </div>
          </GlassCard>

          <GlassCard className="p-6 space-y-6">
            <h2 className="text-xl font-medium font-display">Preferences</h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Reduced Motion</p>
                  <p className="text-sm text-[var(--text-secondary)]">Minimize animations across the app</p>
                </div>
                <button 
                  onClick={toggleAnimations}
                  className="w-14 h-8 rounded-full bg-[var(--border-color)] p-1 relative flex items-center transition-colors"
                >
                  <div className={cn("w-6 h-6 rounded-full bg-white shadow-sm transition-transform", !animationsEnabled ? "translate-x-6 bg-[var(--accent)]" : "")} />
                </button>
              </div>

              <div className="pt-4 border-t border-[var(--border-color)]">
                <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                  <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Clear Data</p>
                  <p className="text-xs text-orange-600/80 dark:text-orange-400/80 mt-1 mb-3">This will permanently delete your calculation history.</p>
                  <button className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors">
                    Clear History
                  </button>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

      </motion.div>
    </div>
  );
}
