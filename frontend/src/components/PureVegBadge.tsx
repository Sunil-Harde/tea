'use client';

import React from 'react';

export interface PureVegBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'badge' | 'pill' | 'minimal';
  className?: string;
  showText?: boolean;
}

export const PureVegBadge: React.FC<PureVegBadgeProps> = ({
  size = 'md',
  variant = 'pill',
  className = '',
  showText = true,
}) => {
  // Dimension tokens
  const containerPadding = {
    sm: 'px-2.5 py-1 text-[11px] gap-1.5',
    md: 'px-3.5 py-1.5 text-xs gap-2',
    lg: 'px-4 py-2 text-sm gap-2.5',
  }[size];

  const emblemSquareSize = {
    sm: 'w-3.5 h-3.5 p-0.5 border-[1.5px]',
    md: 'w-4 h-4 p-0.5 border-[1.5px]',
    lg: 'w-5 h-5 p-0.5 border-2',
  }[size];

  const emblemCircleDotSize = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  }[size];

  // Official FSSAI Indian Pure Veg Emblem
  const VegEmblem = (
    <div
      className={`rounded-sm flex items-center justify-center shrink-0 border-[#166534] dark:border-[#4ADE80] bg-white dark:bg-[#0F172A] transition-colors duration-300 ${emblemSquareSize}`}
      title="100% Pure Vegetarian"
      aria-label="100% Pure Vegetarian"
    >
      <div
        className={`rounded-full bg-[#166534] dark:bg-[#4ADE80] transition-colors duration-300 ${emblemCircleDotSize}`}
      />
    </div>
  );

  // Minimal variant (for compact spaces like inside product card thumbnails)
  if (variant === 'minimal') {
    return (
      <div
        className={`inline-flex items-center space-x-1.5 transition-transform duration-200 hover:scale-105 select-none ${className}`}
        title="100% Pure Vegetarian"
      >
        {VegEmblem}
        {showText && (
          <span className="font-bold text-[#166534] dark:text-[#4ADE80] text-[11px] tracking-wide">
            Pure Veg
          </span>
        )}
      </div>
    );
  }

  // Premium Pill / Badge Variant:
  // Light Mode:
  //   Background: #DCFCE7 (Light Green)
  //   Border: #22C55E (Green)
  //   Text: #166534 (Dark Green, 6.8:1 contrast - WCAG AAA)
  //   Icon: Green
  // Dark Mode:
  //   Background: #1E293B
  //   Border: #22C55E
  //   Text: #FFFFFF (White, 14.2:1 contrast - WCAG AAA)
  //   Icon: #4ADE80 (Bright Green)
  //   Shadow: Soft Green Glow
  // Hover: Slight lift (-translate-y-0.5), Scale 1.03, soft glow, 300ms transition
  const radiusClass = variant === 'pill' ? 'rounded-[16px]' : 'rounded-[14px]';

  return (
    <div
      role="status"
      aria-label="100% Pure Vegetarian"
      className={`inline-flex items-center border-[1.5px] font-sans font-bold tracking-wide backdrop-blur-md transition-all duration-300 ease-out select-none cursor-default hover:scale-[1.03] hover:-translate-y-0.5 shadow-xs hover:shadow-md bg-[#DCFCE7] border-[#22C55E] text-[#166534] dark:bg-[#1E293B] dark:border-[#22C55E] dark:text-[#FFFFFF] dark:shadow-[0_0_15px_rgba(34,197,94,0.35)] dark:hover:shadow-[0_0_22px_rgba(34,197,94,0.55)] ${radiusClass} ${containerPadding} ${className}`}
    >
      {VegEmblem}
      {showText && (
        <span className="whitespace-nowrap transition-colors duration-300">
          100% Pure Vegetarian
        </span>
      )}
    </div>
  );
};
