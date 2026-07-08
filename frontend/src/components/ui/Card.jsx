import React from 'react';
import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  onClick,
  hoverable = true,
  animate = true,
  ...props
}) {
  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  const hoverStyle = hoverable 
    ? "hover:translate-y-[-2px] hover:border-emerald-500/20 hover:shadow-lg hover:shadow-emerald-950/20"
    : "";

  return (
    <motion.div
      variants={animate ? cardVariants : {}}
      initial={animate ? "hidden" : undefined}
      whileInView={animate ? "visible" : undefined}
      viewport={{ once: true, margin: "-20px" }}
      onClick={onClick}
      className={`glass-card rounded-2xl p-6 transition-all duration-300 ${hoverStyle} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
