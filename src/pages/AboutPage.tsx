import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { Lightbulb, Maximize, Palette } from 'lucide-react';

export default function AboutPage() {
  const pillars = [
    {
      title: 'Minimal',
      description: 'We believe that visual noise distracts from thought. Calcora is stripped of unnecessary elements, presenting only what you need, exactly when you need it.',
      icon: Maximize
    },
    {
      title: 'Precise',
      description: 'Built on top of robust mathematical engines, every calculation is handled with the highest degree of accuracy, from simple arithmetic to complex matrix algebra.',
      icon: Lightbulb
    },
    {
      title: 'Beautiful',
      description: 'Functionality should not come at the expense of form. With curated color palettes and smooth typography, calculating becomes a visual pleasure.',
      icon: Palette
    }
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-display font-medium text-[var(--text-primary)] mb-6">About Calcora</h1>
        <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          The scientific calculator, reimagined for the modern thinker.
        </p>
      </motion.div>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-24"
      >
        <h2 className="text-3xl font-display font-medium text-[var(--text-primary)] mb-8 text-center">Our Philosophy</h2>
        <GlassCard variant="heavy" className="p-8 md:p-12">
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
            Mathematics is the universal language of truth, but the tools we use to explore it have remained stagnant for decades. Traditional calculators are cluttered, confusing, and visually unappealing. 
          </p>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
            Calcora was born from a simple question: What if a calculator felt like a calm workspace? By merging Japanese minimalist design principles with powerful computational capabilities, we've created an environment where your thoughts can flow without friction.
          </p>
        </GlassCard>
      </motion.section>

      <section className="mb-24">
        <h2 className="text-3xl font-display font-medium text-[var(--text-primary)] mb-12 text-center">The Three Pillars</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15 }}
              className="h-full"
            >
              <GlassCard className="p-8 h-full flex flex-col items-center text-center group border-[var(--border-color)] hover:border-[var(--accent)]/30 transition-colors">
                <div className="w-16 h-16 rounded-full bg-[var(--accent-light)] flex items-center justify-center text-[var(--accent)] mb-6 transition-transform group-hover:scale-110">
                  <pillar.icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-medium text-[var(--text-primary)] mb-4">{pillar.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{pillar.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-display font-medium text-[var(--text-primary)] mb-12 text-center">Built With</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'Math.js', 'Recharts', 'Lucide'].map((tech, i) => (
            <motion.div 
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="p-6 text-center hover:bg-[var(--accent-light)] transition-colors cursor-default">
                <span className="font-medium text-[var(--text-primary)]">{tech}</span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
