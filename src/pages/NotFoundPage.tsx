import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MatteButton from '../components/ui/MatteButton';
import { ArrowLeft, Sigma, Pi } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[var(--bg-primary)]">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 opacity-10 dark:opacity-20 text-[var(--text-primary)] flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="w-[800px] h-[800px] border border-dashed rounded-full" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 70, repeat: Infinity, ease: "linear" }} className="absolute w-[600px] h-[600px] border border-[var(--border-color)] rounded-full" />
        
        <div className="absolute top-1/4 left-1/4"><Pi size={120} /></div>
        <div className="absolute bottom-1/4 right-1/4"><Sigma size={100} /></div>
        <div className="absolute top-1/3 right-1/3 text-8xl font-serif">∞</div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10"
      >
        <h1 className="text-9xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--text-primary)] to-[var(--text-secondary)] mb-6">
          404
        </h1>
        <h2 className="text-3xl font-medium text-[var(--text-primary)] mb-4">Equation Unsolvable</h2>
        <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-md mx-auto">
          The page you are looking for does not exist in this coordinate system. It may have been moved or deleted.
        </p>
        
        <Link to="/">
          <MatteButton variant="primary" className="px-8 gap-2">
            <ArrowLeft size={18} /> Return Home
          </MatteButton>
        </Link>
      </motion.div>
    </div>
  );
}
