import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // primary, secondary, danger, outline, ghost
  className = '',
  disabled = false,
  loading = false,
  icon: Icon = null,
  iconPosition = 'left',
  ...props
}) {
  const baseStyle = "relative inline-flex items-center justify-center gap-2 px-5 py-2.5 font-primary text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer overflow-hidden focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-950/20 active:scale-[0.98]",
    secondary: "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-950/20 active:scale-[0.98]",
    danger: "bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-950/20 active:scale-[0.98]",
    outline: "border border-white/10 text-gray-300 hover:bg-white/5 hover:text-white active:scale-[0.98]",
    ghost: "text-gray-400 hover:bg-white/5 hover:text-white active:scale-[0.98]"
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin text-current" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="h-4 w-4" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="h-4 w-4" />}
        </>
      )}
    </motion.button>
  );
}
