import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { Code2, Globe, Mail, MapPin, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DeveloperPage() {
  // Generate fake contribution graph data
  const contributionWeeks = Array.from({ length: 52 }, () => 
    Array.from({ length: 7 }, () => Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0)
  );

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto min-h-screen">
      <div className="grid md:grid-cols-12 gap-12">
        {/* Left Column - Profile */}
        <div className="md:col-span-4 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard variant="heavy" className="p-8 text-center relative overflow-hidden">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-light)] flex items-center justify-center mb-6 shadow-xl relative z-10 border-4 border-white/20 dark:border-white/5">
                <span className="text-4xl font-display font-medium text-white mix-blend-overlay">SC</span>
              </div>
              <h1 className="text-2xl font-display font-medium text-[var(--text-primary)] mb-1">Shubham</h1>
              <p className="text-[var(--text-secondary)] font-medium mb-4">Full-Stack Developer</p>
              
              <div className="flex flex-col gap-3 text-sm text-[var(--text-secondary)] text-left w-full mt-8">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-[var(--accent)]" /> 
                  <span>Planet Earth</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase size={16} className="text-[var(--accent)]" /> 
                  <span>Independent Creator</span>
                </div>
              </div>

              <div className="flex justify-center gap-4 mt-8 pt-8 border-t border-[var(--border-color)]">
                <a href="#" className="p-2 rounded-full hover:bg-[var(--accent-light)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                  <Code2 size={20} />
                </a>
                <a href="#" className="p-2 rounded-full hover:bg-[var(--accent-light)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                  <Globe size={20} />
                </a>
                <a href="#" className="p-2 rounded-full hover:bg-[var(--accent-light)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Right Column - Content */}
        <div className="md:col-span-8 space-y-12">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-display font-medium text-[var(--text-primary)] mb-6">About Me</h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
              I am a passionate software engineer dedicated to building elegant, high-performance web applications. I believe that complex technical problems can be solved with simple, beautiful interfaces. 
            </p>
            
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'Framer Motion', 'UI/UX Design', 'Next.js'].map((skill) => (
                <span key={skill} className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)]">
                  {skill}
                </span>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-2xl font-display font-medium text-[var(--text-primary)] mb-6 flex items-center justify-between">
              <span>Featured Project</span>
            </h2>
            <Link to="/" className="block group">
              <GlassCard className="p-8 border-[var(--border-color)] group-hover:border-[var(--accent)] transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-display font-medium text-[var(--accent)] mb-2">Calcora</h3>
                    <p className="text-[var(--text-secondary)]">A premium, minimalist scientific calculator workspace.</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">Active</span>
                </div>
                <div className="flex gap-2 mt-6">
                  <span className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-xs font-medium text-[var(--text-secondary)]">TypeScript</span>
                </div>
              </GlassCard>
            </Link>
          </motion.section>

          {/* Decorative Contribution Graph */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-2xl font-display font-medium text-[var(--text-primary)] mb-6">Activity</h2>
            <GlassCard className="p-6 overflow-hidden">
              <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
                {contributionWeeks.map((week, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    {week.map((level, j) => (
                      <div 
                        key={j} 
                        className="contribution-cell"
                        style={{ 
                          backgroundColor: level === 0 ? 'var(--bg-secondary)' : 
                                         level === 1 ? 'var(--accent-light)' : 
                                         level === 2 ? 'var(--accent)' : 
                                         level === 3 ? 'var(--accent)' : 'var(--text-primary)',
                          opacity: level === 0 ? 0.5 : level === 1 ? 0.6 : level === 2 ? 0.8 : 1
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-4 text-xs text-[var(--text-secondary)]">
                <span>Learn how I built this</span>
                <div className="flex items-center gap-2">
                  <span>Less</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-sm bg-[var(--bg-secondary)] opacity-50" />
                    <div className="w-3 h-3 rounded-sm bg-[var(--accent-light)] opacity-60" />
                    <div className="w-3 h-3 rounded-sm bg-[var(--accent)] opacity-80" />
                    <div className="w-3 h-3 rounded-sm bg-[var(--text-primary)]" />
                  </div>
                  <span>More</span>
                </div>
              </div>
            </GlassCard>
          </motion.section>

        </div>
      </div>
    </div>
  );
}
