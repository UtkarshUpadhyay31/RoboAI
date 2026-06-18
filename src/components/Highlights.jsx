import React from 'react';
import { motion } from 'framer-motion';
import { Video, Bot, BrainCircuit, Trophy, Award, GraduationCap } from 'lucide-react';
import Card from '../ui/Card';

const Highlights = () => {
  const highlights = [
    {
      icon: <Video className="w-6 h-6 text-cyan-400" />,
      title: 'Live Interactive Sessions',
      description: 'Interact with mentors in real-time. No boring prerecorded lectures, but live interactive coding, discussions, and quick-fire quizzes.',
      color: 'cyan',
    },
    {
      icon: <Bot className="w-6 h-6 text-violet-400" />,
      title: 'Hands-on Robotics Projects',
      description: 'Design and simulate virtual robot motors, circuits, and sensors. Translate ideas into working code using interactive online toolkits.',
      color: 'violet',
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-fuchsia-400" />,
      title: 'AI Fundamentals',
      description: 'Explore neural networks, computer vision, and machine learning models in a fun, kid-friendly visual environment.',
      color: 'pink',
    },
    {
      icon: <Trophy className="w-6 h-6 text-cyan-400" />,
      title: 'Weekly Challenges',
      description: 'Participate in friendly weekend hackathons, test logic skills against peers, and earn exclusive digital badges.',
      color: 'cyan',
    },
    {
      icon: <Award className="w-6 h-6 text-violet-400" />,
      title: 'Certificate of Completion',
      description: 'Receive a verified, shareable digital certificate detailing project milestones to highlight summer achievements.',
      color: 'violet',
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-fuchsia-400" />,
      title: 'Expert Mentorship',
      description: 'Learn directly from top industry programmers and robotics graduates who love mentoring kids.',
      color: 'pink',
    },
  ];

  return (
    <section id="highlights" className="relative py-24 z-10 overflow-hidden">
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
            🔥 Program Features
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            A Premium <span className="text-gradient">Learning Experience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg mt-4 font-light leading-relaxed"
          >
            We combine high-end technology curricula with highly engaging learning methods to inspire future scientists.
          </motion.p>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {highlights.map((item, index) => (
            <Card
              key={index}
              delay={index * 0.1}
              className="flex flex-col items-start text-left h-full group"
            >
              {/* Icon Container with glowing background */}
              <div className="relative p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] mb-6 transition-all duration-300 group-hover:scale-110 group-hover:border-white/20">
                <div className={`absolute inset-0 rounded-2xl blur-[12px] opacity-25 transition-opacity duration-300 group-hover:opacity-60 bg-gradient-to-tr ${
                  item.color === 'cyan' ? 'from-cyan-500 to-blue-500' :
                  item.color === 'violet' ? 'from-violet-500 to-indigo-500' :
                  'from-fuchsia-500 to-pink-500'
                }`} />
                <div className="relative z-10">{item.icon}</div>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Highlights;
