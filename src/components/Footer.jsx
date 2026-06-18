import React from 'react';
import { Cpu, Mail, Phone, MapPin, MessageSquare, ArrowUp } from 'lucide-react';

// Custom inline SVG icons for social media to avoid lucide-react bundle compatibility issues
const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = () => {
  const socialLinks = [
    { icon: <TwitterIcon className="w-5 h-5" />, href: '#', name: 'Twitter' },
    { icon: <GithubIcon className="w-5 h-5" />, href: '#', name: 'GitHub' },
    { icon: <LinkedinIcon className="w-5 h-5" />, href: '#', name: 'LinkedIn' },
    { icon: <MessageSquare className="w-5 h-5" />, href: '#', name: 'Discord' },
  ];

  const quickLinks = [
    { name: 'Highlights', href: '#highlights' },
    { name: 'Details', href: '#details' },
    { name: 'Outcomes', href: '#outcomes' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'FAQ', href: '#faq' },
  ];

  const contactInfo = [
    { icon: <Mail className="w-4 h-4 text-cyan-400" />, text: 'hello@roboaiacademy.com' },
    { icon: <Phone className="w-4 h-4 text-violet-400" />, text: '+91 98765 43210' },
    { icon: <MapPin className="w-4 h-4 text-fuchsia-400" />, text: 'Virtual Campus, India / Online Global' },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#02040a] text-slate-400 overflow-hidden z-10">
      {/* Visual top border glow */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-violet-500/40 to-transparent blur-[1px]" />
      
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Logo & Pitch */}
          <div className="flex flex-col gap-4 md:col-span-1">
            <div className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(124,58,237,0.3)]">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span>Robo<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 font-extrabold">AI</span></span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Empowering next-generation innovators with interactive AI, coding, and hands-on robotics workshops built for tomorrow's builders.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center justify-center hover:bg-violet-600 hover:border-violet-500 hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-display text-sm font-semibold tracking-wider uppercase">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.querySelector(link.href);
                    if (el) {
                      window.scrollTo({
                        top: el.getBoundingClientRect().top + window.scrollY - 80,
                        behavior: 'smooth'
                      });
                    }
                  }}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-display text-sm font-semibold tracking-wider uppercase">Contact Details</h4>
            <div className="flex flex-col gap-3">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-3 text-sm">
                  {info.icon}
                  <span className="text-slate-400">{info.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Workshop Quick Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-display text-sm font-semibold tracking-wider uppercase">Summer 2026 Batch</h4>
            <div className="text-sm leading-relaxed text-slate-400">
              <p className="mb-1"><span className="text-white font-medium">Cohort 1:</span> Starts 15 July 2026</p>
              <p className="mb-1"><span className="text-white font-medium">Timings:</span> Weekends (Sat-Sun) 4 PM - 6 PM IST</p>
              <p><span className="text-white font-medium">Ages:</span> 8–14 Years (Grouped by age)</p>
            </div>
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-violet-950/40 to-cyan-950/40 border border-violet-900/30 text-xs text-violet-300">
              ✨ Limited seats available. Only 15 students per batch.
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} RoboAI Academy. All rights reserved. Designed for young minds.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-1.5 hover:text-white text-slate-400 transition-colors py-1 px-2.5 rounded bg-white/[0.03] border border-white/[0.05]"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
