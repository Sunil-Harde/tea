'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Leaf, ShieldCheck, Heart, Sparkles, Award, ArrowRight } from 'lucide-react';
import { PureVegBadge } from '@/components/PureVegBadge';

export default function AboutPage() {
  return (
    <div className="space-y-10 sm:space-y-16 lg:space-y-20 pb-16">
      {/* Hero Banner */}
      <section className="bg-tea-dark text-white py-10 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-8 border-b border-tea-gold/20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-tea-goldLight text-xs font-bold uppercase tracking-widest">
              🍃 Our Origin & Philosophy
            </span>
            <PureVegBadge variant="pill" size="sm" />
          </div>
          <h1 className="title-hero font-serif font-bold tracking-tight">
            Nurturing Pure Living from Himalayan Mist to Cup
          </h1>
          <p className="text-xs sm:text-sm text-tea-cream/80 max-w-2xl mx-auto leading-relaxed">
            Tiranga Tea & Healthy Snacks was founded with a singular conviction: real wellness should be unadulterated, whole-leaf, and free from industrialized food shortcuts.
          </p>
        </div>
      </section>

      {/* Origin Story Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-luxury border border-tea-sage/20 dark:border-dark-border">
            <Image
              src="/images/banners/lifestyle-story.webp"
              alt="Himalayan Tea Estate Garden"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-5">
            <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-widest block">
              The High-Altitude Difference
            </span>
            <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
              Why Whole Leaf Green Tea Matters
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted leading-relaxed">
              Commercial tea bags are almost universally filled with the lowest grade tea dust — pulverized fragments that have lost their delicate essential oils, resulting in a bitter, astringent brew that requires excessive sugar to swallow.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted leading-relaxed">
              At Tiranga, we only pluck the top two tender leaves and the unfurled bud from high-altitude estates situated between 5,500 and 6,500 feet in Himachal Pradesh and Darjeeling. In this cool mountain air, the tea plant grows slowly, concentrating rich amino acids (L-Theanine) and polyphenolic catechins (EGCG).
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
              <div className="p-4 rounded-2xl bg-white dark:bg-dark-card border border-tea-sage/20 dark:border-dark-border shadow-sm">
                <span className="font-bold text-tea-forest dark:text-emerald-400 text-base block">6,500 Feet</span>
                <span className="text-gray-500 dark:text-dark-muted">Pristine Himalayan Estate Elevation</span>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-dark-card border border-tea-sage/20 dark:border-dark-border shadow-sm">
                <span className="font-bold text-tea-forest dark:text-emerald-400 text-base block">320mg</span>
                <span className="text-gray-500 dark:text-dark-muted">Natural Catechins per Infusion</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Snacking Revolution */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-tea-mint/40 dark:bg-slate-900 border border-tea-sage/20 dark:border-dark-border p-8 sm:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <PureVegBadge variant="badge" size="sm" />
                <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-widest block">
                  Mindful Snacking
                </span>
              </div>
              <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
                Vacuum-Roasted Sprouted Moong Bhel: 100% Oil-Free
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted leading-relaxed">
                We observed that while millions of mindful people drink green tea for fitness, they end up pairing it with deep-fried packaged namkeens laden with palm oil and artificial flavor enhancers.
              </p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted leading-relaxed">
                We spent two years developing our proprietary air-puffing and vacuum roasting technique. We sprout organic green moong until living digestive enzymes peak, season with natural pink rock salt, cumin, and garden mint, and roast it with exactly ZERO oil.
              </p>
              <div className="pt-2">
                <Link
                  href="/shop?category=healthy-snacks"
                  className="inline-flex items-center space-x-2 px-6 py-3.5 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-full hover:shadow-gold transition min-h-[44px]"
                >
                  <span>Taste the Oil-Free Crunch</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-card border border-tea-sage/20 dark:border-dark-border">
              <Image
                src="/images/products/sprouts-bhel/main.webp"
                alt="Sprouts Bhel & Healthy Moong Sprout Bowl"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Trust + 100% Pure Vegetarian Badge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="flex justify-center mb-2">
            <PureVegBadge variant="pill" size="md" />
          </div>
          <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
            Our Commitments to You
          </h2>
          <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">
            Every tin sealed, every grain roasted with uncompromising purity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-xs dark:shadow-card-dark space-y-3">
            <div className="w-10 h-10 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center font-bold">
              <Leaf size={20} />
            </div>
            <h4 className="font-bold text-sm text-tea-dark dark:text-dark-text">Direct Farm Sourced</h4>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              Direct fair-trade partnerships with organic smallholders in Himachal and Darjeeling.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-xs dark:shadow-card-dark space-y-3">
            <div className="w-10 h-10 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center font-bold">
              <ShieldCheck size={20} />
            </div>
            <h4 className="font-bold text-sm text-tea-dark dark:text-dark-text">FSSAI Certified Purity</h4>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              Every batch complies with rigorous Indian food safety standards and authentic whole-leaf purity.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-xs dark:shadow-card-dark space-y-3">
            <div className="w-10 h-10 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center font-bold">
              <Sparkles size={20} />
            </div>
            <h4 className="font-bold text-sm text-tea-dark dark:text-dark-text">Zero Artificial Fragrance</h4>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              We never use artificial bergamot sprays or synthetic aroma compounds. Real herbs only.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-xs dark:shadow-card-dark space-y-3">
            <div className="w-10 h-10 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center font-bold">
              <Award size={20} />
            </div>
            <h4 className="font-bold text-sm text-tea-dark dark:text-dark-text">Freshness Guaranteed</h4>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              Hermetically packed in food-grade recyclable gold-embossed airtight tins within days of plucking.
            </p>
          </div>
        </div>
      </section>

      {/* Heritage & Dispatch Location */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-8 sm:p-12 shadow-sm dark:shadow-card-dark text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-widest block">
            Rooted in Maharashtra
          </span>
          <h3 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
            Crafted with Pride Near Rankala, Kolhapur
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted leading-relaxed">
            Our central blending and dispatch atelier is located <strong>Near Rankala, Kolhapur, Maharashtra, India</strong>.
            We package each tin in temperature-controlled rooms to preserve high-mountain antioxidants before express shipping across India.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold text-tea-forest dark:text-emerald-400">
            <span>📞 Care: +91 8390092632 / +91 8788061690</span>
            <span>•</span>
            <span>💬 WhatsApp: +91 8390092632</span>
            <span>•</span>
            <span>✉️ care@tirangatea.com</span>
          </div>
        </div>
      </section>
    </div>
  );
}
