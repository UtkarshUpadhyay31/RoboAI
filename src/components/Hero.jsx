import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, Globe, ShieldAlert, ArrowRight, Play, Sparkles, Cpu } from 'lucide-react';
import Button from '../ui/Button';

const Hero = () => {
  const badges = [
    { icon: <Users className="w-4 h-4 text-violet-400" />, text: 'Age 8–14 Years' },
    { icon: <Clock className="w-4 h-4 text-cyan-400" />, text: '4 Weeks' },
    { icon: <Globe className="w-4 h-4 text-fuchsia-400" />, text: '100% Online' },
    { icon: <Calendar className="w-4 h-4 text-violet-400" />, text: 'Starts 15 July 2026' },
  ];

  const handleScrollToRegister = () => {
    const el = document.querySelector('#register');
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToHighlights = () => {
    const el = document.querySelector('#highlights');
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen pt-32 pb-16 flex items-center justify-center overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Title & Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs md:text-sm mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span>🤖 Summer Cohort Now Open</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white"
          >
            Build the Future with <br />
            <span className="text-gradient">AI & Robotics</span> <br />
            <span className="relative">
              Summer Workshop
              <svg className="absolute bottom-[-10px] left-0 w-full h-[8px] text-violet-500/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-slate-400 text-base md:text-lg lg:text-xl mt-6 leading-relaxed max-w-2xl font-light"
          >
            A high-end, project-based online bootcamp for kids aged 8-14. Master artificial intelligence basics, program real robotics systems, and code automation workflows.
          </motion.p>

          {/* Fee & Specs Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3 mt-8 max-w-xl"
          >
            {badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-slate-300 text-xs font-medium backdrop-blur-md"
              >
                {badge.icon}
                <span>{badge.text}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-950/50 to-cyan-950/50 border border-cyan-500/20 text-cyan-300 text-xs font-semibold backdrop-blur-md">
              💰 Special Fee: ₹2,999
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={handleScrollToRegister}
              className="w-full sm:w-auto shadow-[0_0_30px_rgba(124,58,237,0.4)]"
            >
              Enroll Now <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={handleScrollToHighlights}
              className="w-full sm:w-auto border border-white/10"
            >
              Learn More <Play className="w-4 h-4 ml-2 fill-current" />
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-4 mt-8 pt-8 border-t border-white/[0.06] w-full"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800"
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 200000}?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80`}
                  alt="Student Avatar"
                />
              ))}
            </div>
            <p className="text-slate-400 text-xs md:text-sm font-medium">
              Join <span className="text-white font-bold">1,200+ kids</span> who built robotics projects last summer.
            </p>
          </motion.div>
        </div>

        {/* Right Column: Illustration */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center select-none">
          {/* Main animated space wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[280px] sm:w-[360px] md:w-[420px] h-[280px] sm:h-[360px] md:h-[420px] flex items-center justify-center"
          >
            {/* Glowing background halo */}
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/10 to-cyan-400/10 rounded-full blur-[40px] animate-pulse-slow" />
            
            {/* Rotating Outer Tech Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute w-full h-full rounded-full border border-dashed border-white/10 flex items-center justify-center"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-violet-400/60" />
            </motion.div>
            
            {/* Floating Mid tech Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[80%] h-[80%] rounded-full border border-white/5 flex items-center justify-center"
            >
              <div className="absolute top-1/4 right-0 w-2 h-2 rounded-full bg-fuchsia-400/80 shadow-[0_0_8px_rgba(217,70,239,0.8)]" />
            </motion.div>

            {/* Premium Robotics/AI vector mascot */}
            <motion.div
              className="absolute w-[60%] h-[60%] z-10 drop-shadow-[0_0_30px_rgba(124,58,237,0.35)]"
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Robot Body */}
                <rect x="65" y="90" width="70" height="65" rx="20" fill="url(#bot-body-grad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                
                {/* Screen Face */}
                <rect x="73" y="98" width="54" height="40" rx="12" fill="#070b19" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                
                {/* Animated Eyes */}
                <motion.circle
                  animate={{ scaleY: [1, 0.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
                  cx="90" cy="118" r="5" fill="#22d3ee" className="shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                />
                <motion.circle
                  animate={{ scaleY: [1, 0.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
                  cx="110" cy="118" r="5" fill="#22d3ee" className="shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                />
                
                {/* Robot Antennas */}
                <line x1="100" y1="90" x2="100" y2="70" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
                <circle cx="100" cy="67" r="6" fill="url(#glow-pink)" />
                
                {/* Ear Sensors */}
                <rect x="58" y="105" width="8" height="20" rx="4" fill="#312e81" stroke="rgba(255,255,255,0.1)" />
                <rect x="134" y="105" width="8" height="20" rx="4" fill="#312e81" stroke="rgba(255,255,255,0.1)" />
                
                {/* Heart Light */}
                <motion.circle
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  cx="100" cy="142" r="3.5" fill="#f472b6"
                />

                {/* Cyberpunk circuit vectors overlay */}
                <path d="M45,150 Q100,180 155,150" stroke="rgba(34,211,238,0.2)" strokeWidth="1.5" strokeDasharray="4 4" />
                
                <defs>
                  <linearGradient id="bot-body-grad" x1="65" y1="90" x2="135" y2="155" gradientUnits="userSpaceOnUse">
                    <stop stopColor="rgba(255,255,255,0.08)" />
                    <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
                  </linearGradient>
                  <linearGradient id="glow-pink" x1="94" y1="61" x2="106" y2="73" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f472b6" />
                    <stop offset="1" stopColor="#db2777" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Decorative Floating Icons */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-10 left-10 p-3 rounded-2xl glass-panel text-cyan-400 shadow-lg border-white/10"
            >
              <Cpu className="w-5 h-5 animate-pulse" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-12 right-12 p-3 rounded-2xl glass-panel text-fuchsia-400 shadow-lg border-white/10"
            >
              <span className="text-xs font-mono font-bold">&lt;AI/&gt;</span>
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute top-24 right-4 p-2.5 rounded-xl glass-panel text-violet-400 shadow-md border-white/5"
            >
              <span className="text-xs font-mono font-extrabold">10101</span>
            </motion.div>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
