import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator, LineChart, Grid3x3, Clock, Settings, Info, Menu, X, Hexagon } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function WorkspaceLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Scientific', icon: Calculator, path: '/app/calculator' },
    { name: 'Graph', icon: LineChart, path: '/app/graph' },
    { name: 'Matrix', icon: Grid3x3, path: '/app/matrix' },
    { name: 'History', icon: Clock, path: '/app/history' },
    { name: 'Settings', icon: Settings, path: '/app/settings' },
    { name: 'About', icon: Info, path: '/about' },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[var(--bg-secondary)] relative">
      {/* Mobile Menu Toggle */}
      <div className="lg:hidden absolute top-4 left-4 z-50">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-xl bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm border border-[var(--border-color)]"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ x: isMobileMenuOpen ? 0 : -320 }}
        className={cn(
          "absolute lg:static z-40 h-full w-64 glass-card border-r flex flex-col transition-transform lg:translate-x-0",
          !isMobileMenuOpen && "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <Hexagon className="text-[var(--accent)]" fill="currentColor" size={28} />
          <h2 className="text-xl font-display font-semibold tracking-tight">Calcora</h2>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          <div className="mb-4 px-2">
            <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Workspace</p>
          </div>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-[var(--accent-light)] text-[var(--accent)] font-medium" 
                  : "text-[var(--text-secondary)] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[var(--text-primary)]"
              )}
            >
              <item.icon size={18} className="transition-transform group-hover:scale-110" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[var(--border-color)]">
          <NavLink to="/" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] flex items-center gap-2 px-3 py-2">
            ← Back to Home
          </NavLink>
        </div>
      </motion.aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-full relative">
        <Outlet />
      </main>
    </div>
  );
}
