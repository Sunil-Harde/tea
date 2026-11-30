'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Loader2, Check } from 'lucide-react';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  success?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  success = false,
  icon,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  // Enforce minimum 44px height for mobile touch interaction
  const sizeClasses = {
    sm: 'min-h-[44px] px-4 py-2 text-xs font-bold rounded-xl',
    md: 'min-h-[46px] px-5 py-2.5 text-xs sm:text-sm font-bold rounded-2xl',
    lg: 'min-h-[50px] px-7 py-3 text-sm sm:text-base font-bold rounded-2xl',
  }[size];

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-tea-forest via-emerald-700 to-emerald-600 hover:from-amber-600 hover:via-amber-500 hover:to-amber-600 text-white shadow-md hover:shadow-gold dark:shadow-glow-green border border-emerald-500/30',
    secondary:
      'bg-tea-cream dark:bg-slate-800 text-tea-forest dark:text-emerald-400 border border-tea-sage/30 dark:border-slate-700 hover:border-tea-forest dark:hover:border-emerald-500 shadow-xs',
    gold:
      'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-tea-forest hover:to-emerald-700 text-tea-dark hover:text-white font-extrabold shadow-gold hover:shadow-luxury border border-amber-300/50',
    outline:
      'bg-transparent border-2 border-tea-forest dark:border-emerald-500 text-tea-forest dark:text-emerald-400 hover:bg-tea-forest hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white',
    ghost:
      'bg-transparent text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800',
    danger:
      'bg-red-600 hover:bg-red-700 text-white shadow-md',
  }[variant];

  return (
    <motion.button
      whileHover={disabled || loading ? undefined : { scale: 1.02 }}
      whileTap={disabled || loading ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.18, ease: 'easeInOut' }}
      disabled={disabled || loading}
      className={`relative inline-flex items-center justify-center space-x-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed select-none focus:outline-none focus:ring-2 focus:ring-tea-forest/40 dark:focus:ring-emerald-400/50 ${sizeClasses} ${variantClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center space-x-2">
          <Loader2 size={16} className="animate-spin" />
          <span>Processing...</span>
        </span>
      ) : success ? (
        <span className="flex items-center space-x-2 text-white font-bold animate-fade-in">
          <Check size={18} className="stroke-[3]" />
          <span>Success!</span>
        </span>
      ) : (
        <>
          {icon && <span className="shrink-0">{icon}</span>}
          <span>{children}</span>
        </>
      )}
    </motion.button>
  );
};
