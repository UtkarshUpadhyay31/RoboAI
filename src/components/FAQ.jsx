import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Card from '../ui/Card';

const FAQItem = ({ question, answer, isOpen, toggleOpen }) => {
  return (
    <div className="border-b border-white/[0.08] last:border-b-0 py-4">
      <button
        onClick={toggleOpen}
        className="w-full flex justify-between items-center text-left py-2 font-display text-base md:text-lg font-bold text-white hover:text-cyan-400 transition-colors focus:outline-none cursor-pointer group"
      >
        <span className="pr-4">{question}</span>
        <div className={`p-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] transition-transform duration-300 group-hover:border-cyan-500/30 ${isOpen ? 'rotate-180 bg-violet-650/10 text-cyan-400' : 'text-slate-400'}`}>
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light pt-2 pb-4">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Do students need prior coding experience?',
      answer: 'No prior coding experience is required! The workshop starts with core computational fundamentals and visual block tools before introducing simple script scripting syntax. We welcome absolute beginners and tailor support based on age.',
    },
    {
      question: 'Will recordings be available?',
      answer: 'Yes, absolutely. High-definition recordings of every live session are uploaded to our student portal within 2 hours of class completion. Students receive lifetime access to these recordings, project files, and weekly logic exercises.',
    },
    {
      question: 'What equipment is required?',
      answer: 'All that is needed is a stable internet connection, a web browser (Google Chrome or Microsoft Edge recommended), and a laptop or desktop computer (Windows, macOS, or ChromeOS) with a webcam and microphone. We use browser-based simulator toolkits, so no expensive physical robot hardware is required.',
    },
    {
      question: 'How are classes conducted?',
      answer: 'Classes are conducted live over secure Zoom rooms on Saturdays and Sundays. Each session is 2 hours long: 45 minutes of interactive visual lectures, 60 minutes of guided hands-on coding/simulation labs, and a 15-minute show-and-tell Q&A.',
    },
    {
      question: 'Will students receive certificates?',
      answer: 'Yes! Upon completing the core projects and presenting their project during the Showcase Day, students receive an official, verified digital Certificate of Completion issued by RoboAI Academy, perfect for digital portfolios and showcase links.',
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            ❓ FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg mt-4 font-light leading-relaxed"
          >
            Clear, detailed information for parents about equipment, schedules, and experience.
          </motion.p>
        </div>

        {/* FAQ Accordion container */}
        <Card hoverEffect={false} className="border border-white/[0.06] p-6 md:p-10">
          <div className="flex flex-col">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                toggleOpen={() => handleToggle(index)}
              />
            ))}
          </div>
        </Card>

      </div>
    </section>
  );
};

export default FAQ;
