import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Card from '../ui/Card';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Parent of Kabir, Age 10',
      text: 'Our 10-year-old son was hooked from day one! He built a simulated smart-home automation system in Week 2 and presented it with complete confidence. The live mentors were incredibly encouraging.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
    },
    {
      name: 'Dr. Amit Verma',
      role: 'Parent of Ananya, Age 12',
      text: 'Excellent mentors. The small batch size (just 15 kids) meant my daughter received immediate feedback whenever she got stuck debugging logical loops. The sandbox platform worked flawlessly on her Chromebook.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
    },
    {
      name: 'Rahul K.',
      role: 'Student, Age 13',
      text: 'The robotics simulator is so cool! I loved the weekly weekend challenges and making code instructions for the pathfinder bot. The classes are super fun and do not feel like regular school!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
    },
  ];

  return (
    <section className="relative py-24 z-10 overflow-hidden bg-gradient-to-b from-[#030712] via-[#040816] to-[#030712]">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-[20%] w-[400px] h-[400px] rounded-full bg-violet-900/5 filter blur-[120px]" />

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
            💬 Testimonials
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Loved by Parents <span className="text-gradient">& Students</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg mt-4 font-light leading-relaxed"
          >
            Read reviews from families who participated in our last cohort.
          </motion.p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, index) => (
            <Card
              key={index}
              delay={index * 0.1}
              className="flex flex-col text-left h-full border border-white/[0.05] hover:border-white/10 relative overflow-hidden"
            >
              {/* Quote icon watermark */}
              <Quote className="absolute right-6 top-6 w-12 h-12 text-white/[0.02] pointer-events-none" />

              {/* Star Rating */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light mb-6 flex-grow">
                "{t.text}"
              </p>

              {/* User Bio */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-white/[0.05] mt-auto">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/[0.1]"
                />
                <div>
                  <h4 className="font-display text-sm font-bold text-white leading-tight">
                    {t.name}
                  </h4>
                  <span className="text-slate-400 text-xs mt-0.5 block">
                    {t.role}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
