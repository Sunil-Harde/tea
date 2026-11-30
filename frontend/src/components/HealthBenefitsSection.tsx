'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Flame,
  Sparkles,
  HeartHandshake,
  ShieldOff,
  Zap,
  BatteryCharging,
  Smile,
  Wind,
  Activity,
  Sun,
  Leaf,
  Droplets,
  Brain,
  Scale,
  Heart,
  Dumbbell,
  CheckCircle2,
  Clock,
  LucideIcon,
} from 'lucide-react';
import { getHealthBenefits } from '@/data/healthBenefits';
import { PureVegBadge } from './PureVegBadge';

interface HealthBenefitsSectionProps {
  productSlugOrName: string;
  className?: string;
  showHeader?: boolean;
}

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Flame,
  Sparkles,
  HeartHandshake,
  ShieldOff,
  Zap,
  BatteryCharging,
  Smile,
  Wind,
  Activity,
  Sun,
  Leaf,
  Droplets,
  Brain,
  Scale,
  Heart,
  Dumbbell,
  CheckCircle2,
  Clock,
};

export const HealthBenefitsSection: React.FC<HealthBenefitsSectionProps> = ({
  productSlugOrName,
  className = '',
  showHeader = true,
}) => {
  const data = getHealthBenefits(productSlugOrName);

  return (
    <section className={`space-y-6 ${className}`}>
      {showHeader && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-tea-sage/15 dark:border-dark-border pb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1.5">
              <PureVegBadge size="sm" variant="pill" />
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-tea-forest dark:text-emerald-400">
                100% Organic & Wholesome
              </span>
            </div>
            <h3 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
              Health Benefits & Science
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted mt-0.5 max-w-xl">
              {data.tagline}
            </p>
          </div>

          <span className="text-[11px] font-bold text-tea-forest dark:text-emerald-400 bg-tea-mint/60 dark:bg-emerald-950/50 px-3 py-1.5 rounded-full border border-tea-leaf/30 dark:border-emerald-700/50 w-max shrink-0">
            ✓ Lab Verified Botanical Nutrition
          </span>
        </div>
      )}

      {/* Responsive Benefit Cards Grid: 1 col on mobile, 2 col on tablet, 4 col on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {data.benefits.map((item, idx) => {
          const IconComponent = ICON_MAP[item.icon] || Sparkles;

          return (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group relative bg-white/95 dark:bg-dark-card rounded-3xl p-5 sm:p-6 border border-tea-sage/20 dark:border-dark-border hover:border-tea-gold/60 dark:hover:border-amber-500/50 shadow-card dark:shadow-card-dark hover:shadow-luxury dark:hover:shadow-luxury-dark transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Top Icon and Pill */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-tea-mint via-tea-cream to-amber-50 dark:from-emerald-950/70 dark:via-slate-800 dark:to-amber-950/40 text-tea-forest dark:text-emerald-400 border border-tea-leaf/25 dark:border-emerald-600/30 flex items-center justify-center group-hover:scale-105 group-hover:shadow-glow-green transition-transform duration-300">
                    <IconComponent size={22} className="stroke-[2.2]" />
                  </div>

                  {item.tag && (
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-700/50 uppercase tracking-tight">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <div>
                  <h4 className="font-serif font-bold text-base sm:text-lg text-tea-dark dark:text-dark-text group-hover:text-tea-forest dark:group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-dark-muted mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="pt-3 mt-3 border-t border-gray-100 dark:border-slate-700/50 flex items-center justify-between text-[11px] text-tea-forest dark:text-emerald-400 font-semibold">
                <span>Natural Active Benefit</span>
                <span className="text-tea-gold dark:text-amber-400 font-bold">★ 100% Pure</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
