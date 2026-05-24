import React, { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Hexagon, Menu, X, ArrowRight } from 'lucide-react';
import MatteButton from '../ui/MatteButton';
import { cn } from '../../lib/utils';

export default function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Developer', path: '/developer' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] noise-overlay">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <Hexagon className="text-[var(--accent)] transition-transform group-hover:rotate-12" fill="currentColor" size={28} />
              <span className="text-2xl font-display font-semibold tracking-tight text-[var(--text-primary)]">Calcora</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) => cn(
                    "text-sm font-medium transition-colors hover:text-[var(--accent)]",
                    isActive ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
                  )}
                >
                  {item.name}
                </NavLink>
              ))}
              <Link to="/app/calculator">
                <MatteButton variant="primary" className="py-2 px-5 text-sm h-auto min-h-0 rounded-xl">
                  Open App
                </MatteButton>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-20 left-0 right-0 z-40 glass border-b border-[var(--border-color)] overflow-hidden"
          >
            <nav className="px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => cn(
                    "text-lg font-medium p-3 rounded-xl transition-colors",
                    isActive ? "bg-[var(--accent-light)] text-[var(--accent)]" : "text-[var(--text-secondary)] hover:bg-black/5 dark:hover:bg-white/5"
                  )}
                >
                  {item.name}
                </NavLink>
              ))}
              <Link to="/app/calculator" onClick={() => setIsMobileMenuOpen(false)} className="mt-4">
                <MatteButton variant="primary" className="w-full justify-between">
                  Open App <ArrowRight size={18} />
                </MatteButton>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                <Hexagon className="text-[var(--accent)]" fill="currentColor" size={24} />
                <span className="text-xl font-display font-semibold text-[var(--text-primary)]">Calcora</span>
              </Link>
              <p className="text-[var(--text-secondary)] text-sm max-w-xs">
                A premium scientific calculator built for clarity, precision, and beauty.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-[var(--text-primary)] mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/app/calculator" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Calculator</Link></li>
                <li><Link to="/app/graph" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Graph Plotting</Link></li>
                <li><Link to="/app/matrix" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Matrix Operations</Link></li>
                <li><Link to="/about" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">About Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-[var(--text-primary)] mb-4">Built With</h3>
              <ul className="space-y-3">
                <li className="text-sm text-[var(--text-secondary)]">React & TypeScript</li>
                <li className="text-sm text-[var(--text-secondary)]">Tailwind CSS</li>
                <li className="text-sm text-[var(--text-secondary)]">Framer Motion</li>
                <li className="text-sm text-[var(--text-secondary)]">math.js & Recharts</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[var(--border-color)] mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-secondary)]">
              &copy; {new Date().getFullYear()} Calcora. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/shubham" target="_blank" rel="noreferrer" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                GitHub
              </a>
              <Link to="/developer" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                Developer
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
