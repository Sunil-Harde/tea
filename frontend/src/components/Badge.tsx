'use client';

import React from 'react';
import {
  Sparkles,
  Leaf,
  Award,
  ShieldCheck,
  Flame,
  HeartPulse,
  Clock,
  Zap,
  CheckCircle2,
  LucideIcon,
} from 'lucide-react';

export type BadgeType =
  | 'pure-veg'
  | 'bestseller'
  | 'new-arrival'
  | 'organic'
  | 'fresh-today'
  | 'healthy-choice'
  | 'high-protein'
  | 'sugar-free'
  | 'no-preservatives'
  | 'immunity-booster'
  | 'natural-ingredients';

export interface BadgeProps {
  type?: BadgeType;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
  onClick?: () => void;
}

interface BadgeConfig {
  defaultLabel: string;
  icon: LucideIcon;
  lightBg: string;
  lightBorder: string;
  lightText: string;
  lightIcon: string;
  darkBg: string;
  darkBorder: string;
  darkText: string;
  darkIcon: string;
  darkGlow: string;
  darkHoverGlow: string;
}

const BADGE_CONFIGS: Record<BadgeType, BadgeConfig> = {
  'pure-veg': {
    defaultLabel: '100% Pure Vegetarian',
    icon: Leaf,
    lightBg: 'bg-[#DCFCE7]',
    lightBorder: 'border-[#22C55E]',
    lightText: 'text-[#166534]',
    lightIcon: 'text-[#166534]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#22C55E]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#4ADE80]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(34,197,94,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(34,197,94,0.55)]',
  },
  bestseller: {
    defaultLabel: 'Best Seller',
    icon: Sparkles,
    lightBg: 'bg-[#FEF3C7]',
    lightBorder: 'border-[#F59E0B]',
    lightText: 'text-[#92400E]',
    lightIcon: 'text-[#D97706]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#F59E0B]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#FBBF24]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(245,158,11,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(245,158,11,0.55)]',
  },
  'new-arrival': {
    defaultLabel: 'New Arrival',
    icon: Zap,
    lightBg: 'bg-[#E0E7FF]',
    lightBorder: 'border-[#6366F1]',
    lightText: 'text-[#3730A3]',
    lightIcon: 'text-[#4F46E5]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#818CF8]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#A5B4FC]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(99,102,241,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(99,102,241,0.55)]',
  },
  organic: {
    defaultLabel: '100% Organic',
    icon: Leaf,
    lightBg: 'bg-[#ECFDF5]',
    lightBorder: 'border-[#10B981]',
    lightText: 'text-[#065F46]',
    lightIcon: 'text-[#059669]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#34D399]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#34D399]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(16,185,129,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(16,185,129,0.55)]',
  },
  'fresh-today': {
    defaultLabel: 'Fresh Today',
    icon: Clock,
    lightBg: 'bg-[#E0F2FE]',
    lightBorder: 'border-[#0EA5E9]',
    lightText: 'text-[#075985]',
    lightIcon: 'text-[#0284C7]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#38BDF8]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#38BDF8]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(14,165,233,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(14,165,233,0.55)]',
  },
  'healthy-choice': {
    defaultLabel: 'Healthy Choice',
    icon: HeartPulse,
    lightBg: 'bg-[#DCFCE7]',
    lightBorder: 'border-[#22C55E]',
    lightText: 'text-[#166534]',
    lightIcon: 'text-[#16a34a]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#4ADE80]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#4ADE80]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(34,197,94,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(34,197,94,0.55)]',
  },
  'high-protein': {
    defaultLabel: 'High Protein',
    icon: Flame,
    lightBg: 'bg-[#FFEDD5]',
    lightBorder: 'border-[#F97316]',
    lightText: 'text-[#9A3412]',
    lightIcon: 'text-[#EA580C]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#FB923C]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#FB923C]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(249,115,22,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(249,115,22,0.55)]',
  },
  'sugar-free': {
    defaultLabel: 'Sugar Free',
    icon: ShieldCheck,
    lightBg: 'bg-[#F3E8FF]',
    lightBorder: 'border-[#A855F7]',
    lightText: 'text-[#6B21A8]',
    lightIcon: 'text-[#9333EA]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#C084FC]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#C084FC]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(168,85,247,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(168,85,247,0.55)]',
  },
  'no-preservatives': {
    defaultLabel: 'No Preservatives',
    icon: ShieldCheck,
    lightBg: 'bg-[#CCFBF1]',
    lightBorder: 'border-[#14B8A6]',
    lightText: 'text-[#115E59]',
    lightIcon: 'text-[#0D9488]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#2DD4BF]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#2DD4BF]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(20,184,166,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(20,184,166,0.55)]',
  },
  'immunity-booster': {
    defaultLabel: 'Immunity Booster',
    icon: Award,
    lightBg: 'bg-[#FFE4E6]',
    lightBorder: 'border-[#F43F5E]',
    lightText: 'text-[#9F1239]',
    lightIcon: 'text-[#E11D48]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#FB7185]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#FB7185]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(244,63,94,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(244,63,94,0.55)]',
  },
  'natural-ingredients': {
    defaultLabel: 'Natural Ingredients',
    icon: CheckCircle2,
    lightBg: 'bg-[#ECFCCB]',
    lightBorder: 'border-[#84CC16]',
    lightText: 'text-[#3F6212]',
    lightIcon: 'text-[#65A30D]',
    darkBg: 'dark:bg-[#1E293B]',
    darkBorder: 'dark:border-[#A3E635]',
    darkText: 'dark:text-[#FFFFFF]',
    darkIcon: 'dark:text-[#A3E635]',
    darkGlow: 'dark:shadow-[0_0_15px_rgba(132,204,22,0.35)]',
    darkHoverGlow: 'dark:hover:shadow-[0_0_22px_rgba(132,204,22,0.55)]',
  },
};

export const Badge: React.FC<BadgeProps> = ({
  type = 'pure-veg',
  label,
  size = 'md',
  showIcon = true,
  className = '',
  onClick,
}) => {
  const config = BADGE_CONFIGS[type] || BADGE_CONFIGS['pure-veg'];
  const Icon = config.icon;
  const displayText = label || config.defaultLabel;

  // Sizes: border radius 16px (14-18px range requested), padding, font size
  const sizeClasses = {
    sm: 'px-2.5 py-1 text-[11px] gap-1.5',
    md: 'px-3.5 py-1.5 text-xs gap-2',
    lg: 'px-4 py-2 text-sm gap-2.5',
  }[size];

  const iconSizes = {
    sm: 13,
    md: 15,
    lg: 17,
  }[size];

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : 'status'}
      className={`inline-flex items-center rounded-[16px] border-[1.5px] font-sans font-bold tracking-wide backdrop-blur-md shadow-xs transition-all duration-300 ease-out select-none hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-md ${config.lightBg} ${config.lightBorder} ${config.lightText} ${config.darkBg} ${config.darkBorder} ${config.darkText} ${config.darkGlow} ${config.darkHoverGlow} ${sizeClasses} ${className}`}
    >
      {showIcon && (
        <Icon
          size={iconSizes}
          className={`shrink-0 ${config.lightIcon} ${config.darkIcon} transition-colors duration-300`}
        />
      )}
      <span>{displayText}</span>
    </div>
  );
};
