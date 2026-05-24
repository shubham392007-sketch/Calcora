import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import MatteButton from '../components/ui/MatteButton';
import { Calculator, LineChart, Grid3x3, Keyboard, Palette, Clock, ArrowRight, Sigma, Pi, Divide, Hexagon, FunctionSquare } from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      title: 'Scientific Calculator',
      description: 'Advanced operations including trigonometry, logarithms, factorials, and permutations with real-time evaluation.',
      icon: Calculator,
      link: '/app/calculator',
    },
    {
      title: 'Graph Plotting',
      description: 'Visualize mathematical functions instantly. Plot multiple equations, adjust ranges, and explore graphs interactively.',
      icon: LineChart,
      link: '/app/graph',
    },
    {
      title: 'Matrix Operations',
      description: 'Perform complex linear algebra calculations including determinants, inverses, and matrix multiplication.',
      icon: Grid3x3,
      link: '/app/matrix',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        {/* Floating Background Symbols */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 opacity-10 dark:opacity-20 text-[var(--text-primary)]">
          <motion.div className="absolute top-1/4 left-1/4 text-6xl font-serif" animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>∫</motion.div>
          <motion.div className="absolute top-1/3 right-1/4" animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}><Pi size={64} /></motion.div>
          <motion.div className="absolute bottom-1/4 left-1/3" animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><Sigma size={48} /></motion.div>
          <motion.div className="absolute bottom-1/3 right-1/3 text-5xl font-mono" animate={{ y: [0, 25, 0], rotate: [0, -5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>e</motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tight text-[var(--text-primary)] mb-6 leading-tight">
            Mathematics, <span className="text-[var(--accent)] italic">Refined.</span>
          </h1>
          <p className="text-lg md:text-2xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            A scientific calculator built for clarity, precision, and beauty. Experience seamless computation in a calm, focused workspace.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/app/calculator">
              <MatteButton variant="primary" className="w-full sm:w-auto text-lg px-8 py-4 gap-2">
                Open Calculator <ArrowRight size={20} />
              </MatteButton>
            </Link>
            <a href="#features">
              <MatteButton variant="ghost" className="w-full sm:w-auto text-lg px-8 py-4 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                Explore Features
              </MatteButton>
            </a>
          </div>
        </motion.div>

        {/* Mini Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-20 w-full max-w-2xl relative mx-auto"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[var(--accent)] to-transparent opacity-20 blur-2xl rounded-full" />
          <GlassCard variant="heavy" className="p-8 flex flex-col items-end justify-center relative overflow-hidden group text-right">
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-green-400/80" />
            </div>
            <p className="text-[var(--text-secondary)] font-mono text-xl mb-2 mt-4 transition-transform group-hover:-translate-y-1">2π × sin(45°)</p>
            <p className="text-[var(--text-primary)] font-mono text-5xl font-medium tracking-tight transition-transform group-hover:scale-105 origin-right">4.4428829381</p>
          </GlassCard>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-[var(--bg-secondary)]/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-medium text-[var(--text-primary)] mb-4">Powerful Capabilities</h2>
            <p className="text-[var(--text-secondary)] text-lg">Everything you need for advanced mathematics, beautifully designed.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className="h-full"
              >
                <Link to={feature.link} className="block h-full outline-none">
                  <GlassCard className="h-full p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] group border-[var(--border-color)] hover:border-[var(--accent)]/30">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-light)] text-[var(--accent)] flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3">
                      <feature.icon size={28} />
                    </div>
                    <h3 className="text-xl font-medium text-[var(--text-primary)] mb-3">{feature.title}</h3>
                    <p className="text-[var(--text-secondary)] leading-relaxed">{feature.description}</p>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-medium text-[var(--text-primary)] mb-6 leading-tight">
              Designed for focus. <br/> Built for speed.
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-8 leading-relaxed">
              Calcora removes the visual clutter typical of scientific calculators, allowing you to focus entirely on your work. The interface responds instantly to your thoughts.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Palette, text: '6 Premium Color Themes' },
                { icon: Keyboard, text: 'Full Keyboard Support' },
                { icon: Clock, text: 'Persistent History Tracking' },
                { icon: Divide, text: 'DEG & RAD Modes' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-secondary)] border border-[var(--border-color)]">
                    <item.icon size={18} />
                  </div>
                  <span className="font-medium text-[var(--text-primary)]">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square md:aspect-[4/3] rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-color)] overflow-hidden relative flex items-center justify-center p-8">
              {/* Decorative elements representing code/structure */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--text-primary)_1px,transparent_1px)] bg-[size:24px_24px]" />
              <GlassCard variant="heavy" className="w-full max-w-sm p-6 shadow-2xl relative z-10 rotate-[-2deg] transition-transform hover:rotate-0 duration-500">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-8 h-8 rounded bg-[var(--accent-light)] flex items-center justify-center text-[var(--accent)]"><FunctionSquare size={16} /></div>
                  <span className="text-xs font-medium px-2 py-1 rounded bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]">RAD</span>
                </div>
                <div className="text-right mb-2 text-sm text-[var(--text-secondary)] font-mono">cos(π/4)</div>
                <div className="text-right text-4xl font-medium font-mono">0.70710678</div>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Hexagon className="text-[var(--accent)] mx-auto mb-8" size={48} strokeWidth={1.5} />
          <h2 className="text-4xl md:text-5xl font-display font-medium text-[var(--text-primary)] mb-8 tracking-tight">
            Ready to calculate?
          </h2>
          <Link to="/app/calculator" className="inline-block">
            <MatteButton variant="primary" className="text-lg px-10 py-5 gap-3 shadow-xl shadow-[var(--accent)]/20 hover:shadow-[var(--accent)]/40 transition-shadow">
              Launch Workspace <ArrowRight size={20} />
            </MatteButton>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
