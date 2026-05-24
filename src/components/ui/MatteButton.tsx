import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';

interface MatteButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'primary' | 'secondary' | 'ghost' | 'calc-num' | 'calc-op' | 'calc-func' | 'calc-eq';
}

export default function MatteButton({ children, className, variant = 'default', ...props }: MatteButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        'rounded-2xl font-medium transition-all duration-200 flex items-center justify-center cursor-pointer',
        
        // Standard Variants
        variant === 'default' && 'px-6 py-3 bg-[var(--bg-secondary)] hover:bg-black/5 dark:hover:bg-white/10 border border-black/5 dark:border-white/5',
        variant === 'primary' && 'px-6 py-3 bg-[var(--accent)] text-white hover:opacity-90 shadow-sm',
        variant === 'secondary' && 'px-6 py-3 bg-[var(--accent-light)] text-[var(--accent)] hover:opacity-80',
        variant === 'ghost' && 'px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10',
        
        // Calculator specific variants
        variant === 'calc-num' && 'w-full h-full min-h-[64px] bg-[var(--calc-bg)] hover:bg-[var(--calc-key-hover)] text-xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-[var(--border-color)] dark:border-white/5',
        variant === 'calc-op' && 'w-full h-full min-h-[64px] bg-[var(--calc-key)] hover:bg-[var(--calc-key-hover)] text-xl text-[var(--accent)] border border-transparent dark:border-white/5',
        variant === 'calc-func' && 'w-full h-full min-h-[48px] bg-transparent hover:bg-black/5 dark:hover:bg-white/10 text-sm text-[var(--text-secondary)]',
        variant === 'calc-eq' && 'w-full h-full min-h-[64px] bg-[var(--accent)] text-white shadow-md hover:shadow-lg',
        
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
