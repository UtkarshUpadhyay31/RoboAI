import React from 'react';
import { motion } from 'framer-motion';

const Sparkles = () => {
  // Generate configuration for random floating tech particles
  const particles = [
    { size: 4, top: '15%', left: '8%', delay: 0, duration: 6 },
    { size: 6, top: '45%', left: '85%', delay: 1, duration: 8 },
    { size: 3, top: '75%', left: '12%', delay: 2.5, duration: 7 },
    { size: 5, top: '25%', left: '78%', delay: 1.5, duration: 9 },
    { size: 4, top: '60%', left: '48%', delay: 3, duration: 5 },
    { size: 3, top: '90%', left: '68%', delay: 0.5, duration: 6.5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Dynamic Ambient Blur Blobs */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[-10%] left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-ambient-violet filter blur-[80px] md:blur-[120px] opacity-60"
      />
      <motion.div
        animate={{
          x: [0, -30, 30, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[20%] right-[-5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-ambient-cyan filter blur-[80px] md:blur-[100px] opacity-40"
      />
      <motion.div
        animate={{
          x: [0, 20, -40, 0],
          y: [0, 50, -20, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[40%] left-[40%] w-[300px] md:w-[450px] h-[300px] md:h-[450px] rounded-full bg-ambient-pink filter blur-[90px] md:blur-[110px] opacity-30"
      />

      {/* Tech Grid Backdrop */}
      <div className="absolute inset-0 bg-radial-grid opacity-70" />

      {/* Futuristic Floating Sparks/Stars */}
      {particles.map((p, index) => (
        <motion.div
          key={index}
          style={{
            position: 'absolute',
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          className="rounded-full bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default Sparkles;
