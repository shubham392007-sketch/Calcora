import React, { useEffect } from 'react';
import { useCalculatorStore } from '../store/useCalculatorStore';
import GlassCard from '../components/ui/GlassCard';
import MatteButton from '../components/ui/MatteButton';
import { Delete, Divide, Plus, Minus, X, Equal } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CalculatorPage() {
  const { 
    expression, displayResult, angleMode, 
    append, clear, deleteLast, evaluate, toggleAngleMode 
  } = useCalculatorStore();

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      
      // Prevent default for specific keys to avoid scrolling etc.
      if (['Enter', 'Backspace', 'Escape'].includes(key)) {
        e.preventDefault();
      }

      if (/[0-9.]/.test(key)) append(key);
      if (['+', '-', '(', ')', '^'].includes(key)) append(key);
      if (key === '*') append('×');
      if (key === '/') append('÷');
      if (key === 'Enter' || key === '=') evaluate();
      if (key === 'Backspace') deleteLast();
      if (key === 'Escape') clear();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [append, evaluate, deleteLast, clear]);

  const handleFuncClick = (func: string) => {
    append(func + '(');
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-4">
      <GlassCard variant="heavy" className="w-full max-w-sm overflow-hidden flex flex-col h-full max-h-[800px]">
        {/* Display Section */}
        <div className="p-6 pb-2 flex-shrink-0 flex flex-col items-end min-h-[140px] justify-end relative">
          <div className="absolute top-4 left-4 flex gap-2">
            <button 
              onClick={toggleAngleMode}
              className="text-xs font-medium px-2 py-1 rounded bg-black/5 dark:bg-white/10 hover:bg-black/10 transition-colors"
            >
              {angleMode}
            </button>
          </div>
          
          <div className="w-full overflow-x-auto text-right mb-1 text-[var(--text-secondary)] scrollbar-hide">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
              className="text-2xl font-mono whitespace-nowrap min-h-[32px]"
            >
              {expression}
            </motion.div>
          </div>
          
          <div className="w-full overflow-x-auto text-right scrollbar-hide">
            <motion.div 
              key={displayResult}
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className="text-5xl font-mono font-medium tracking-tight whitespace-nowrap"
            >
              {displayResult || (expression ? ' ' : '0')}
            </motion.div>
          </div>
        </div>

        {/* Scientific Functions */}
        <div className="px-4 py-2 grid grid-cols-5 gap-2 border-t border-[var(--border-color)]">
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('sin')}>sin</MatteButton>
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('cos')}>cos</MatteButton>
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('tan')}>tan</MatteButton>
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('log')}>log</MatteButton>
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('ln')}>ln</MatteButton>
          
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('asin')}>sin⁻¹</MatteButton>
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('acos')}>cos⁻¹</MatteButton>
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('atan')}>tan⁻¹</MatteButton>
          <MatteButton variant="calc-func" onClick={() => append('π')}>π</MatteButton>
          <MatteButton variant="calc-func" onClick={() => append('e')}>e</MatteButton>
          
          <MatteButton variant="calc-func" onClick={() => append('^')}>xʸ</MatteButton>
          <MatteButton variant="calc-func" onClick={() => handleFuncClick('sqrt')}>√</MatteButton>
          <MatteButton variant="calc-func" onClick={() => append('!')}>x!</MatteButton>
          <MatteButton variant="calc-func" onClick={() => append('(')}>(</MatteButton>
          <MatteButton variant="calc-func" onClick={() => append(')')}>)</MatteButton>
        </div>

        {/* Main Keypad */}
        <div className="p-4 grid grid-cols-4 gap-3 flex-1 bg-[var(--calc-bg)]">
          <MatteButton variant="calc-op" className="text-red-500 hover:text-red-600" onClick={clear}>AC</MatteButton>
          <MatteButton variant="calc-op" onClick={deleteLast}><Delete size={20} /></MatteButton>
          <MatteButton variant="calc-op" onClick={() => append('%')}>%</MatteButton>
          <MatteButton variant="calc-op" onClick={() => append('÷')}><Divide size={24} /></MatteButton>

          <MatteButton variant="calc-num" onClick={() => append('7')}>7</MatteButton>
          <MatteButton variant="calc-num" onClick={() => append('8')}>8</MatteButton>
          <MatteButton variant="calc-num" onClick={() => append('9')}>9</MatteButton>
          <MatteButton variant="calc-op" onClick={() => append('×')}><X size={24} /></MatteButton>

          <MatteButton variant="calc-num" onClick={() => append('4')}>4</MatteButton>
          <MatteButton variant="calc-num" onClick={() => append('5')}>5</MatteButton>
          <MatteButton variant="calc-num" onClick={() => append('6')}>6</MatteButton>
          <MatteButton variant="calc-op" onClick={() => append('-')}><Minus size={24} /></MatteButton>

          <MatteButton variant="calc-num" onClick={() => append('1')}>1</MatteButton>
          <MatteButton variant="calc-num" onClick={() => append('2')}>2</MatteButton>
          <MatteButton variant="calc-num" onClick={() => append('3')}>3</MatteButton>
          <MatteButton variant="calc-op" onClick={() => append('+')}><Plus size={24} /></MatteButton>

          <MatteButton variant="calc-num" className="col-span-2" onClick={() => append('0')}>0</MatteButton>
          <MatteButton variant="calc-num" onClick={() => append('.')}>.</MatteButton>
          <MatteButton variant="calc-eq" onClick={evaluate}><Equal size={24} /></MatteButton>
        </div>
      </GlassCard>
    </div>
  );
}
