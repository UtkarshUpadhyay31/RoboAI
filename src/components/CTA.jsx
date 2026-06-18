import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Cpu, Sparkles } from 'lucide-react';
import Button from '../ui/Button';

const CTA = () => {
  const handleScrollToRegister = () => {
    const el = document.querySelector('#register');
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Large glass box container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl glass-panel p-8 sm:p-16 text-center overflow-hidden border border-white/[0.08] shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
        >
          {/* Internal gradients for ambient glow */}
          <div className="absolute top-[-30%] left-[20%] w-[400px] h-[400px] rounded-full bg-violet-600/10 filter blur-[80px]" />
          <div className="absolute bottom-[-30%] right-[20%] w-[400px] h-[400px] rounded-full bg-cyan-500/10 filter blur-[80px]" />
          
          {/* Dynamic high-tech grid overlay */}
          <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />

          {/* Icon floatings */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-8 left-12 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-violet-400 hidden md:block"
          >
            <Cpu className="w-5 h-5" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-8 right-12 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-cyan-400 hidden md:block"
          >
            <Bot className="w-5 h-5 animate-pulse" />
          </motion.div>

          {/* Subheading tag */}
          <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs md:text-sm mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Summer 2026 Admissions Closing Soon</span>
          </div>

          {/* Heading */}
          <h2 className="relative z-10 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
            Ready to Build <br className="sm:hidden" />
            <span className="text-gradient">the Future?</span>
          </h2>

          {/* Paragraph */}
          <p className="relative z-10 text-slate-300 text-base md:text-lg font-light leading-relaxed max-w-xl mx-auto mb-10">
            Secure your child's seat in our premium interactive cohort. Small batch size limit (15 students) guarantees personalized mentorship.
          </p>

          {/* Action button */}
          <div className="relative z-10 flex justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={handleScrollToRegister}
              className="font-bold shadow-[0_0_35px_rgba(124,58,237,0.5)] scale-105 hover:scale-110"
            >
              Reserve Your Seat <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Bottom fine print */}
          <p className="relative z-10 text-slate-500 text-xs mt-6 font-light">
            No credit card required for callback. 100% money-back guarantee during Week 1.
          </p>
        </motion.div>
        
      </div>
    </section>
  );
};

export default CTA;
