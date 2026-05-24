import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import MatteButton from '../components/ui/MatteButton';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-display font-medium text-[var(--text-primary)] mb-4">Get in Touch</h1>
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
          Have a question, feedback, or just want to say hi? We'd love to hear from you.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-12 items-start">
        <motion.div 
          className="md:col-span-2 space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard className="p-8 border-[var(--border-color)]">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-light)] flex items-center justify-center text-[var(--accent)] mb-6">
              <Mail size={24} />
            </div>
            <h3 className="text-xl font-medium text-[var(--text-primary)] mb-2">Email Us</h3>
            <p className="text-[var(--text-secondary)] mb-4">For general inquiries and support.</p>
            <a href="mailto:hello@calcora.app" className="text-[var(--accent)] font-medium hover:underline">hello@calcora.app</a>
          </GlassCard>

          <GlassCard className="p-8 border-[var(--border-color)]">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-light)] flex items-center justify-center text-[var(--accent)] mb-6">
              <MessageSquare size={24} />
            </div>
            <h3 className="text-xl font-medium text-[var(--text-primary)] mb-2">Feedback</h3>
            <p className="text-[var(--text-secondary)]">We are constantly improving. Let us know how we can make Calcora better for you.</p>
          </GlassCard>
        </motion.div>

        <motion.div 
          className="md:col-span-3"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <GlassCard variant="heavy" className="p-8 md:p-10">
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-medium text-[var(--text-primary)] mb-2">Message Sent!</h3>
                <p className="text-[var(--text-secondary)]">Thank you for reaching out. We'll get back to you soon.</p>
                <MatteButton variant="secondary" className="mt-8" onClick={() => setStatus('idle')}>
                  Send Another Message
                </MatteButton>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="floating-label-group">
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      className="w-full bg-transparent border-b-2 border-[var(--border-color)] focus:border-[var(--accent)] outline-none pt-4 pb-2 text-[var(--text-primary)] transition-colors peer"
                      placeholder=" "
                    />
                    <label htmlFor="name">Your Name</label>
                  </div>
                  <div className="floating-label-group">
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      className="w-full bg-transparent border-b-2 border-[var(--border-color)] focus:border-[var(--accent)] outline-none pt-4 pb-2 text-[var(--text-primary)] transition-colors peer"
                      placeholder=" "
                    />
                    <label htmlFor="email">Email Address</label>
                  </div>
                </div>
                
                <div className="floating-label-group">
                  <textarea 
                    id="message" 
                    required 
                    rows={4}
                    className="w-full bg-transparent border-b-2 border-[var(--border-color)] focus:border-[var(--accent)] outline-none pt-4 pb-2 text-[var(--text-primary)] transition-colors peer resize-none"
                    placeholder=" "
                  ></textarea>
                  <label htmlFor="message">Your Message</label>
                </div>

                <div className="pt-4">
                  <MatteButton 
                    type="submit" 
                    variant="primary" 
                    className="w-full md:w-auto px-10 gap-2"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'} 
                    {status !== 'submitting' && <Send size={18} />}
                  </MatteButton>
                </div>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
