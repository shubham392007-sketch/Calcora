import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import MatteButton from '../components/ui/MatteButton';
import { motion } from 'framer-motion';
import * as math from 'mathjs';

export default function MatrixPage() {
  const [matrixA, setMatrixA] = useState([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
  const [matrixB, setMatrixB] = useState([[9, 8, 7], [6, 5, 4], [3, 2, 1]]);
  const [result, setResult] = useState<number[][] | null>(null);
  const [error, setError] = useState('');

  const handleOp = (op: string) => {
    setError('');
    try {
      let res;
      if (op === 'A+B') res = math.add(matrixA, matrixB);
      if (op === 'A-B') res = math.subtract(matrixA, matrixB);
      if (op === 'A*B') res = math.multiply(matrixA, matrixB);
      if (op === 'det(A)') res = [[math.det(matrixA)]];
      if (op === 'inv(A)') res = math.inv(matrixA);
      if (op === 'trans(A)') res = math.transpose(matrixA);
      
      setResult(res as number[][]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Operation failed');
    }
  };

  const updateMatrix = (matrix: number[][], setMatrix: React.Dispatch<React.SetStateAction<number[][]>>, r: number, c: number, val: string) => {
    const num = Number(val);
    if (isNaN(num)) return;
    const newM = [...matrix.map(row => [...row])];
    newM[r][c] = num;
    setMatrix(newM);
  };

  const renderMatrix = (m: number[][], setM: React.Dispatch<React.SetStateAction<number[][]>>, title: string) => (
    <GlassCard className="p-6 flex-1">
      <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-4">{title}</h3>
      <div className="grid grid-cols-3 gap-2">
        {m.map((row, r) => row.map((val, c) => (
          <input
            key={`${r}-${c}`}
            type="text"
            value={val}
            onChange={(e) => updateMatrix(m, setM, r, c, e.target.value)}
            className="w-full text-center bg-transparent border-b border-[var(--border-color)] focus:border-[var(--accent)] outline-none font-mono py-2 transition-colors"
          />
        )))}
      </div>
    </GlassCard>
  );

  return (
    <div className="p-4 md:p-8 h-full flex flex-col max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Matrix Operations</h1>
        <p className="text-[var(--text-secondary)]">Perform linear algebra calculations.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
        {renderMatrix(matrixA, setMatrixA, 'Matrix A (3x3)')}
        {renderMatrix(matrixB, setMatrixB, 'Matrix B (3x3)')}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-6">
        <MatteButton variant="secondary" onClick={() => handleOp('A+B')}>A + B</MatteButton>
        <MatteButton variant="secondary" onClick={() => handleOp('A-B')}>A - B</MatteButton>
        <MatteButton variant="secondary" onClick={() => handleOp('A*B')}>A × B</MatteButton>
        <MatteButton variant="secondary" onClick={() => handleOp('det(A)')}>det(A)</MatteButton>
        <MatteButton variant="secondary" onClick={() => handleOp('inv(A)')}>A⁻¹</MatteButton>
        <MatteButton variant="secondary" onClick={() => handleOp('trans(A)')}>Aᵀ</MatteButton>
      </div>

      <GlassCard className="p-6 flex-1 min-h-[200px] flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-medium text-[var(--text-secondary)]">Result</h3>
          {error && <span className="text-sm text-red-500">{error}</span>}
        </div>
        <div className="flex-1 flex items-center justify-center">
          {result ? (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${result[0].length}, minmax(0, 1fr))` }}>
              {result.map((row, r) => row.map((val, c) => (
                <div key={`res-${r}-${c}`} className="px-6 py-4 bg-[var(--bg-secondary)] rounded-xl font-mono text-center border border-[var(--border-color)]">
                  {Number(val.toFixed(4))}
                </div>
              )))}
            </motion.div>
          ) : (
            <p className="text-[var(--text-secondary)]">Select an operation to see the result.</p>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
