import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-display font-medium transition-all duration-300 rounded-full cursor-pointer focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const sizes = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm md:text-base tracking-wide',
    lg: 'px-8 py-3.5 text-base md:text-lg tracking-wide',
  };

  const variants = {
    primary: 'bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.6)] hover:brightness-110 border border-white/10',
    secondary: 'glass-panel text-white hover:bg-white/10 hover:border-white/20 border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.5)]',
    glow: 'bg-white text-slate-950 font-semibold shadow-[0_0_15px_rgba(255,255,255,0.5)] hover:shadow-[0_0_25px_rgba(255,255,255,0.85)] border border-white hover:bg-slate-50',
    text: 'text-slate-300 hover:text-white bg-transparent border-none shadow-none',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
