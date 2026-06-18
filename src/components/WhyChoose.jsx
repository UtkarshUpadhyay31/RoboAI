import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Shield, UserCheck, Flame, Users2 } from 'lucide-react';
import Card from '../ui/Card';

const WhyChoose = () => {
  const reasons = [
    {
      icon: <BookOpen className="w-6 h-6 text-violet-400" />,
      title: 'Industry-Inspired Curriculum',
      description: 'Co-created by industry software developers and robotics researchers, translating heavy tech concepts into playful, block and script-based lessons.',
    },
    {
      icon: <Flame className="w-6 h-6 text-cyan-400" />,
      title: 'Project-Based Learning',
      description: 'Every week ends with building a working project. Students build smart house simulations, chatbot systems, pathfinder robots, and auto-sorting models.',
    },
    {
      icon: <UserCheck className="w-6 h-6 text-fuchsia-400" />,
      title: 'Live Mentor Support',
      description: 'Instructors guide students actively. We support them through screen shares and code sandboxes to resolve any bugs or compiler issues instantly.',
    },
    {
      icon: <Users2 className="w-6 h-6 text-cyan-400" />,
      title: 'Small Batch Size',
      description: 'We keep cohort batch sizes capped at 15. This allows personalized attention and group workshop projects, keeping everyone active and included.',
    },
    {
      icon: <Shield className="w-6 h-6 text-violet-400" />,
      title: 'Fun & Engaging Activities',
      description: 'Say goodbye to dry coding blocks. We run coding quizzes, robot escape-room contests, and automated mini-games to maintain high enthusiasm.',
    },
    {
      icon: <Award className="w-6 h-6 text-fuchsia-400" />,
      title: 'Showcase Day & Certificates',
      description: 'On the final day, students showcase their best robotics systems and automation flows to parents and peers. Earn verified digital credentials.',
    },
  ];

  return (
    <section id="why-us" className="relative py-24 z-10 overflow-hidden bg-gradient-to-b from-[#030712] via-[#040817] to-[#030712]">
      {/* Background blurs */}
      <div className="absolute top-1/2 left-[-10%] w-[300px] h-[300px] rounded-full bg-violet-600/5 filter blur-3xl" />
      <div className="absolute top-1/3 right-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-600/5 filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            🌟 Why Choose Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Built for the Next Generation of <span className="text-gradient">Innovators</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg mt-4 font-light leading-relaxed"
          >
            We go beyond generic tutorial videos by crafting live mentoring hubs that teach core engineering logic.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <Card
              key={index}
              delay={index * 0.1}
              className="flex flex-col items-start text-left h-full border border-white/[0.05] hover:border-violet-500/30 transition-all duration-300 group"
            >
              {/* Highlight bar on left of hover */}
              <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-violet-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Icon */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] mb-5 text-slate-300 group-hover:text-white transition-colors">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-3">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                {reason.description}
              </p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;
