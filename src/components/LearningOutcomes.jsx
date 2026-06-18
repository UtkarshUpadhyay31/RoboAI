import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Hammer, Lightbulb, Zap, Network, Sparkles, CheckCircle2 } from 'lucide-react';
import Card from '../ui/Card';

const LearningOutcomes = () => {
  const outcomes = [
    {
      icon: <Cpu className="w-5 h-5 text-violet-400" />,
      title: 'Understand AI Fundamentals',
      desc: 'Demystify neural networks, computer vision, and machine learning models in a child-friendly, interactive way.',
      skills: ['Neural Networks', 'Machine Learning', 'Computer Vision'],
    },
    {
      icon: <Hammer className="w-5 h-5 text-cyan-400" />,
      title: 'Build Beginner Robotics Projects',
      desc: 'Assemble and program virtual circuits, configure sensors, and control robotic motors through simulations.',
      skills: ['Circuit Design', 'Sensor Programming', 'Motor Controls'],
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-fuchsia-400" />,
      title: 'Learn Problem-Solving Skills',
      desc: 'Formulate algorithmic approaches to debugging code, optimizing circuits, and resolving design problems.',
      skills: ['Debugging', 'Refactoring', 'Logical Analysis'],
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      title: 'Create Simple Automation Workflows',
      desc: 'Use script loops and event listeners to build helpful automated systems (like smart home lighting and alarm simulations).',
      skills: ['Event Triggers', 'Automation Loop Scripts', 'Integrations'],
    },
    {
      icon: <Network className="w-5 h-5 text-violet-400" />,
      title: 'Develop Logical Thinking',
      desc: 'Deconstruct complex computational processes into step-by-step instructions (pseudo-code and state structures).',
      skills: ['Algorithms', 'Conditional Logic', 'State Variables'],
    },
    {
      icon: <Sparkles className="w-5 h-5 text-fuchsia-400" />,
      title: 'Gain Confidence with Technology',
      desc: 'Shift from being passive consumers of technology to active creators, building and pitching original ideas.',
      skills: ['Software Design', 'Presentation Skills', 'Tech Confidence'],
    },
  ];

  return (
    <section id="outcomes" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            🎯 Learning Outcomes
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            What Students <span className="text-gradient">Will Achieve</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg mt-4 font-light leading-relaxed"
          >
            Our project-centered curriculum focuses on practical tech fluency, analytical thinking, and confidence.
          </motion.p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {outcomes.map((outcome, index) => (
            <Card
              key={index}
              delay={index * 0.1}
              className="flex flex-col items-start text-left h-full border border-white/[0.06] hover:border-white/15 transition-all duration-300"
            >
              {/* Card Header Info */}
              <div className="flex items-center gap-3.5 mb-5 w-full">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  {outcome.icon}
                </div>
                <h3 className="font-display text-base md:text-lg font-bold text-white leading-snug">
                  {outcome.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
                {outcome.desc}
              </p>

              {/* Skills Badges */}
              <div className="mt-auto pt-4 border-t border-white/[0.04] w-full flex flex-wrap gap-2">
                {outcome.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.05] text-[10px] sm:text-xs text-slate-300 font-medium"
                  >
                    <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LearningOutcomes;
