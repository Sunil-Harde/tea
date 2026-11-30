'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'responsive';
  showSubtitle?: boolean;
  href?: string;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  size = 'responsive',
  showSubtitle = true,
  href = '/',
  className = '',
}) => {
  const iconSizes = {
    sm: 'w-8 h-8 sm:w-9 sm:h-9',
    md: 'w-10 h-10 sm:w-11 sm:h-11',
    lg: 'w-12 h-12 sm:w-14 sm:h-14',
    responsive: 'w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11',
  };

  const titleSizes = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl md:text-2xl',
    lg: 'text-2xl sm:text-3xl',
    responsive: 'text-base sm:text-lg md:text-2xl',
  };

  const subSizes = {
    sm: 'text-[7.5px] sm:text-[8px] tracking-[0.14em]',
    md: 'text-[8.5px] sm:text-[9.5px] tracking-[0.16em]',
    lg: 'text-[10px] sm:text-[11px] tracking-[0.18em]',
    responsive: 'text-[7.5px] sm:text-[8.5px] md:text-[9.5px] tracking-[0.14em] sm:tracking-[0.16em]',
  };

  const isDark = variant === 'dark';

  const content = (
    <div className={`flex items-center space-x-2 sm:space-x-2.5 group cursor-pointer select-none ${className}`}>
      {/* Tiranga Emblem: Tea Cup, Fresh Green Tea Leaves, Saffron-White-Green Accents */}
      <div
        className={`relative ${iconSizes[size]} rounded-xl sm:rounded-2xl p-[1.5px] sm:p-[2px] bg-gradient-to-tr from-[#315C38] via-[#FFFFFF] to-[#FF9933] shadow-sm group-hover:scale-105 transition-transform duration-300 flex-shrink-0`}
      >
        <div className="w-full h-full rounded-[10px] sm:rounded-[14px] bg-white flex items-center justify-center p-1 relative overflow-hidden">
          <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full relative z-10"
          >
            {/* Saffron Aroma Steam */}
            <path
              d="M14 6C14 4.5 15.2 3.5 16 2.5M19 6.5C19 5.2 20.2 4.2 21 3"
              stroke="#FF9933"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Tea Cup Body */}
            <path
              d="M9 13H27C27 13 26.5 24 18 24C9.5 24 9 13 9 13Z"
              fill="url(#tirangaCupGrad)"
              stroke="#24150F"
              strokeWidth="0.8"
            />

            {/* Subtle Saffron-White-Green Tricolour Accent */}
            <path d="M10.5 16H25.5" stroke="#FF9933" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M11 17.6H25" stroke="#FFFFFF" strokeWidth="0.9" strokeLinecap="round" />
            <path d="M11.6 19.2H24.4" stroke="#315C38" strokeWidth="1.2" strokeLinecap="round" />

            {/* Handle */}
            <path
              d="M26 15C28.5 15 29.5 16.5 29.5 18C29.5 19.5 28 21 25.5 21"
              stroke="#3B2418"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Golden Saucer */}
            <path
              d="M8 26C12.5 27.5 23.5 27.5 28 26"
              stroke="#D9A441"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Fresh Green Tea Leaves */}
            <path
              d="M18 13C16 10 13 9 10.5 10C10.5 12.5 13 14 15.5 13.8"
              fill="#315C38"
            />
            <path
              d="M18 13C20 9.5 23 8.5 25.5 9.5C25.5 12 23 13.5 20.5 13.5"
              fill="#4B7F52"
            />

            <defs>
              <linearGradient
                id="tirangaCupGrad"
                x1="9"
                y1="13"
                x2="27"
                y2="24"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#4F3222" />
                <stop offset="1" stopColor="#24150F" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center space-x-1">
          <span
            className={`font-serif font-bold ${titleSizes[size]} tracking-tight leading-none transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-coffee dark:text-white'
            }`}
          >
            Tiranga
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-honey inline-block mb-0.5 flex-shrink-0" />
        </div>

        {showSubtitle && (
          <span
            className={`font-sans font-semibold uppercase ${subSizes[size]} mt-0.5 leading-tight transition-colors duration-300 ${
              isDark ? 'text-white/85' : 'text-coffee-muted dark:text-cream/80'
            }`}
          >
            Tea & Healthy Snacks
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
};


