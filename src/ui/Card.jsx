import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  delay = 0,
  hoverEffect = true,
  onClick,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hoverEffect ? { 
        y: -6, 
        borderColor: 'rgba(255,255,255,0.15)',
        backgroundColor: 'rgba(255,255,255,0.04)',
        boxShadow: '0 10px 30px -10px rgba(124,58,237,0.25)' 
      } : undefined}
      onClick={onClick}
      className={`glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden ${hoverEffect ? 'cursor-pointer glass-panel-hover' : ''} ${className}`}
      {...props}
    >
      {/* Visual Accent glow line inside */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {children}
    </motion.div>
  );
};

export default Card;
