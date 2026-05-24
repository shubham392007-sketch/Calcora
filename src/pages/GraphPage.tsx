import React, { useState, useMemo } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import * as math from 'mathjs';

export default function GraphPage() {
  const [equations, setEquations] = useState([{ id: 1, expr: 'sin(x)', color: '#65725e' }]);
  const [range, setRange] = useState({ min: -10, max: 10 });

  const data = useMemo(() => {
    const points = [];
    const step = (range.max - range.min) / 100;
    
    for (let x = range.min; x <= range.max; x += step) {
      const point: Record<string, number> = { x: Number(x.toFixed(2)) };
      
      equations.forEach(eq => {
        try {
          if (!eq.expr) return;
          const compiled = math.compile(eq.expr);
          const y = compiled.evaluate({ x });
          if (typeof y === 'number' && !isNaN(y) && Math.abs(y) < 1000) {
            point[`y${eq.id}`] = y;
          }
        } catch {
          // ignore invalid expressions
        }
      });
      
      points.push(point);
    }
    return points;
  }, [equations, range]);

  const updateEquation = (id: number, expr: string) => {
    setEquations(eqs => eqs.map(eq => eq.id === id ? { ...eq, expr } : eq));
  };

  return (
    <div className="p-4 md:p-8 h-full flex flex-col md:flex-row gap-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex-1 min-h-[400px]">
        <GlassCard className="w-full h-full p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-display font-medium">Graph Plotting</h2>
          </div>
          <div className="flex-1 w-full relative min-h-[300px]" style={{ minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" opacity={0.5} vertical={false} />
                <XAxis 
                  dataKey="x" 
                  type="number" 
                  domain={[range.min, range.max]} 
                  stroke="var(--text-secondary)" 
                  tick={{ fill: 'var(--text-secondary)' }}
                  tickLine={false}
                  axisLine={{ stroke: 'var(--border-color)' }}
                />
                <YAxis 
                  domain={['auto', 'auto']} 
                  stroke="var(--text-secondary)" 
                  tick={{ fill: 'var(--text-secondary)' }}
                  tickLine={false}
                  axisLine={{ stroke: 'var(--border-color)' }}
                  width={40}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-primary)', 
                    borderColor: 'var(--border-color)',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <ReferenceLine y={0} stroke="var(--text-secondary)" opacity={0.5} />
                <ReferenceLine x={0} stroke="var(--text-secondary)" opacity={0.5} />
                
                {equations.map(eq => (
                  <Line 
                    key={eq.id}
                    type="monotone" 
                    dataKey={`y${eq.id}`} 
                    stroke={eq.color} 
                    strokeWidth={2} 
                    dot={false}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full md:w-80 space-y-6">
        <GlassCard className="p-6">
          <h3 className="font-medium mb-4">Equations</h3>
          <div className="space-y-3">
            {equations.map(eq => (
              <div key={eq.id} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: eq.color }} />
                <span className="font-mono text-sm text-[var(--text-secondary)]">y =</span>
                <input
                  type="text"
                  value={eq.expr}
                  onChange={(e) => updateEquation(eq.id, e.target.value)}
                  className="flex-1 bg-transparent border-b border-[var(--border-color)] focus:border-[var(--accent)] outline-none font-mono text-sm px-1 py-1 transition-colors"
                  placeholder="e.g. sin(x)"
                />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-medium mb-4">Range Options</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[var(--text-secondary)] mb-1 block">X Min</label>
              <input 
                type="number" 
                value={range.min} 
                onChange={(e) => setRange({ ...range, min: Number(e.target.value) })}
                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="text-xs text-[var(--text-secondary)] mb-1 block">X Max</label>
              <input 
                type="number" 
                value={range.max} 
                onChange={(e) => setRange({ ...range, max: Number(e.target.value) })}
                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
