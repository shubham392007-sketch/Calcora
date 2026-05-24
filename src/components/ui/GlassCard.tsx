import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'flat' | 'heavy';
}

export default function GlassCard({ children, className, variant = 'default', ...props }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'rounded-3xl border transition-colors duration-300',
        variant === 'default' && 'bg-white/60 backdrop-blur-xl border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:bg-black/40 dark:border-white/10 dark:shadow-[0_8px_32px_rgba(0,0,0,0.2)]',
        variant === 'flat' && 'bg-white/40 backdrop-blur-md border-white/20 shadow-sm dark:bg-black/20 dark:border-white/5',
        variant === 'heavy' && 'bg-white/80 backdrop-blur-2xl border-white/60 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:bg-[#1a1a1a]/80 dark:border-white/20 dark:shadow-[0_12px_40px_rgba(0,0,0,0.3)]',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
