import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Clock, Globe, CreditCard, Calendar, Award, Code, GraduationCap, Sparkles } from 'lucide-react';
import Card from '../ui/Card';

// Animated Stats Counter Component
const StatsCounter = ({ value, suffix = '', label, delay = 0 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const target = parseFloat(value);
  const isFloat = value.includes('.');

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const duration = 1500; // 1.5s animation

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const currentVal = progress * target;
      if (isFloat) {
        setCount(parseFloat(currentVal.toFixed(1)));
      } else {
        setCount(Math.floor(currentVal));
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value); // Make sure it hits the exact target
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target, value, isFloat]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="font-display text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-300 to-violet-400 mb-2"
      >
        {count}
        {suffix}
      </motion.div>
      <div className="text-slate-400 text-xs sm:text-sm font-medium tracking-wide uppercase">{label}</div>
    </div>
  );
};

const Details = () => {
  const details = [
    {
      icon: <Users className="w-5 h-5 text-violet-400" />,
      label: 'Age Group',
      value: '8–14 Years',
      desc: 'Optimized age brackets for visual/text blocks.',
    },
    {
      icon: <Clock className="w-5 h-5 text-cyan-400" />,
      label: 'Duration',
      value: '4 Weeks',
      desc: '16+ Hours of active learning & mentorship.',
    },
    {
      icon: <Globe className="w-5 h-5 text-fuchsia-400" />,
      label: 'Mode',
      value: '100% Online',
      desc: 'Live Zoom sessions + Collaborative web sandbox.',
    },
    {
      icon: <CreditCard className="w-5 h-5 text-cyan-400" />,
      label: 'Fee',
      value: '₹2,999',
      desc: 'Inclusive of taxes, software access, and certs.',
    },
    {
      icon: <Calendar className="w-5 h-5 text-violet-400" />,
      label: 'Start Date',
      value: '15 July 2026',
      desc: 'Classes held on Saturdays & Sundays.',
    },
  ];

  const stats = [
    { value: '12', suffix: '+', label: 'Hands-on Projects' },
    { value: '24', suffix: 'h+', label: 'Live Mentorship' },
    { value: '15', suffix: '', label: 'Max Batch Size' },
    { value: '4.9', suffix: '★', label: 'Parent Rating' },
  ];

  return (
    <section id="details" className="relative py-24 z-10 overflow-hidden bg-gradient-to-b from-[#030712] via-[#050b1d] to-[#030712]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            📋 Schedule & Details
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Key Program <span className="text-gradient">Specifications</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg mt-4 font-light leading-relaxed"
          >
            Everything you need to know about batch scheduling, price, and curriculum parameters.
          </motion.p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Core Specs (Grid of 5 cards) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {details.map((detail, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col p-6 rounded-2xl glass-panel relative overflow-hidden transition-all duration-300 hover:border-white/15 ${
                  index === 4 ? 'sm:col-span-2' : ''
                }`}
              >
                {/* Micro glowing indicator inside card */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/[0.015] to-transparent rounded-full" />
                
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block">
                      {detail.label}
                    </span>
                    <span className="text-white text-lg font-bold font-display">
                      {detail.value}
                    </span>
                  </div>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm font-light mt-auto">
                  {detail.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right Block: Stats Counter + Quick CTA Box */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <StatsCounter
                  key={index}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  delay={index * 0.1}
                />
              ))}
            </div>

            {/* Premium Note */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-violet-650/10 via-fuchsia-600/5 to-cyan-500/5 border border-violet-500/25 relative overflow-hidden flex flex-col gap-3.5 justify-center"
            >
              <div className="absolute top-[-10%] right-[-10%] w-24 h-24 rounded-full bg-violet-500/15 filter blur-xl" />
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-white font-bold font-display text-sm tracking-wide">
                  Limited Batch Size
                </span>
              </div>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
                To guarantee optimal student-mentor interactions, we strictly limit each batch to <span className="text-white font-semibold">15 students</span>. Instructors provide individual guidance during interactive coding segments.
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Details;
