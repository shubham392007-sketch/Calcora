/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import * as math from 'mathjs';

interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
  favorite: boolean;
}

interface CalculatorState {
  expression: string;
  displayResult: string;
  angleMode: 'DEG' | 'RAD';
  history: HistoryItem[];
  
  // Actions
  append: (value: string) => void;
  clear: () => void;
  deleteLast: () => void;
  evaluate: () => void;
  toggleAngleMode: () => void;
  clearHistory: () => void;
  toggleFavorite: (id: string) => void;
  loadHistoryItem: (expression: string) => void;
}

export const useCalculatorStore = create<CalculatorState>()(
  persist(
    (set, get) => ({
      expression: '',
      displayResult: '',
      angleMode: 'DEG',
      history: [],

      append: (value: string) => {
        set((state) => {
          const newExpression = state.expression + value;
          // Try to live evaluate if possible
          let preview = '';
          try {
            // Very basic live preview, skip on errors or incomplete expressions
            const result = evaluateExpression(newExpression, state.angleMode);
            if (result !== undefined && result !== null && !isNaN(result as number)) {
              preview = String(math.format(result, { precision: 14 }));
            }
          } catch {
            // Silent error for live preview
          }
          return { expression: newExpression, displayResult: preview || state.displayResult };
        });
      },

      clear: () => set({ expression: '', displayResult: '' }),

      deleteLast: () => {
        set((state) => {
          const newExpression = state.expression.slice(0, -1);
          let preview = '';
          if (newExpression) {
            try {
              const result = evaluateExpression(newExpression, state.angleMode);
              if (result !== undefined && result !== null && !isNaN(result as number)) {
                preview = String(math.format(result, { precision: 14 }));
              }
            } catch {
              // silent
            }
          }
          return { expression: newExpression, displayResult: preview };
        });
      },

      evaluate: () => {
        const { expression, angleMode, history } = get();
        if (!expression) return;

        try {
          const res = evaluateExpression(expression, angleMode);
          const formattedResult = String(math.format(res, { precision: 14 }));
          
          const newHistoryItem: HistoryItem = {
            id: Date.now().toString(),
            expression,
            result: formattedResult,
            timestamp: Date.now(),
            favorite: false,
          };

          set({
            expression: formattedResult,
            displayResult: '',
            history: [newHistoryItem, ...history].slice(0, 100), // Keep last 100
          });
        } catch {
          set({ displayResult: 'Error' });
        }
      },

      toggleAngleMode: () => set((state) => ({ angleMode: state.angleMode === 'DEG' ? 'RAD' : 'DEG' })),
      
      clearHistory: () => set({ history: [] }),
      
      toggleFavorite: (id: string) => set((state) => ({
        history: state.history.map(item => item.id === id ? { ...item, favorite: !item.favorite } : item)
      })),

      loadHistoryItem: (expression: string) => set({ expression, displayResult: '' }),
    }),
    {
      name: 'calcora-calculator-storage',
      partialize: (state) => ({ history: state.history, angleMode: state.angleMode }),
    }
  )
);

// Helper function to handle math evaluation with DEG/RAD support
function evaluateExpression(expr: string, mode: 'DEG' | 'RAD') {
  let toEvaluate = expr;
  
  // Very basic preprocessing for UI specific buttons like π, e, ×, ÷
  toEvaluate = toEvaluate.replace(/×/g, '*');
  toEvaluate = toEvaluate.replace(/÷/g, '/');
  toEvaluate = toEvaluate.replace(/π/g, 'pi');
  toEvaluate = toEvaluate.replace(/e/g, 'e');

  // Create a math node tree
  const node = math.parse(toEvaluate);
  
  // Transform trigonometric functions if in DEG mode
  if (mode === 'DEG') {
    const transformed = node.transform(function (node: any) {
      if ((node as any).isFunctionNode) {
        const functionNode = node as any;
        if (['sin', 'cos', 'tan', 'sec', 'csc', 'cot'].includes(functionNode.fn.name)) {
          // Convert argument from degrees to radians: arg * (pi / 180)
          return new (math as any).FunctionNode(functionNode.fn, [
            new (math as any).OperatorNode('*', 'multiply', [
              functionNode.args[0],
              new (math as any).OperatorNode('/', 'divide', [
                new (math as any).SymbolNode('pi'),
                new (math as any).ConstantNode(180)
              ])
            ])
          ]);
        }
        if (['asin', 'acos', 'atan', 'asec', 'acsc', 'acot'].includes(functionNode.fn.name)) {
          // Convert result from radians to degrees: func(arg) * (180 / pi)
          return new (math as any).OperatorNode('*', 'multiply', [
            node,
            new (math as any).OperatorNode('/', 'divide', [
              new (math as any).ConstantNode(180),
              new (math as any).SymbolNode('pi')
            ])
          ]);
        }
      }
      return node;
    });
    return transformed.evaluate();
  }

  return node.evaluate();
}
