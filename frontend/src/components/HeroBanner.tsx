'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Activity,
  Flame,
  Dumbbell,
  Leaf,
  type LucideIcon,
} from 'lucide-react';

type HeroSlide = {
  id: string;
  image: string;
  alt: string;
  badge: string;
  badgeIcon: LucideIcon;
  heading: string;
  highlight: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

const heroSlides: HeroSlide[] = [
  {
    id: 'fitness-wellness',
    image: '/images/hero/tiranga-green-tea.webp',
    alt: 'Green tea with fresh tea leaves, natural honey, rolled oats with banana, brown bread peanut butter banana sandwich, sprouts bhel on a wooden board beside a fitness bottle and towel',
    badge: 'FOR GYM • CARDIO • ACTIVE MORNINGS',
    badgeIcon: Activity,
    heading: 'Fuel Your Active Day',
    highlight: 'The Healthy & Tasty Way.',
    description:
      'Green teas and wholesome snacks for your workout routine, busy mornings and everyday lifestyle.',
    ctaHref: '/shop',
    ctaLabel: 'Shop Now',
  },
  {
    id: 'gulachi-tea',
    image: '/images/hero/Sunrise Tea Garden Still Life.png',
    alt: 'Warm golden green tea served with jaggery and fresh green tea leaves on dark wood',
    badge: 'FOR GYM • CARDIO • ACTIVE MORNINGS',
    badgeIcon: Flame,
    heading: 'Discover Pure',
    highlight: 'Gulachi Green Tea.',
    description:
      'Clean green tea infused with natural sugarcane jaggery for smooth energy before your workout or morning walk.',
    ctaHref: '/product/gulachi-green-tea',
    ctaLabel: 'Shop Now',
  },
  {
    id: 'lemon-refresh',
    image: '/images/hero/lemon-green-tea.webp',
    alt: 'Fresh lemon green tea with citrus slices and mint leaves',
    badge: 'FOR GYM • CARDIO • ACTIVE MORNINGS',
    badgeIcon: Dumbbell,
    heading: 'Stay Light &',
    highlight: 'Refreshed Every Day.',
    description:
      'Pair aromatic green teas and black coffee with freshly prepared sprouts, oats, laddus, and crisp salads.',
    ctaHref: '/shop',
    ctaLabel: 'Shop Now',
  },
];

export const HeroBanner: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];
  const BadgeIcon = slide.badgeIcon;

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      className="relative w-full isolate overflow-hidden bg-[#0B3D2E]"
      aria-label="Tiranga Tea & Healthy Snacks Active Lifestyle Hero"
    >
      <div className="relative w-full flex flex-col lg:flex-row lg:items-center lg:min-h-[580px] xl:min-h-[610px]">
        {/* DESKTOP: Sharp photo seamlessly masked into the green left side */}
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[75%] z-[1] overflow-hidden bg-[#0B3D2E] pointer-events-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 18%, black 44%, black 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 18%, black 44%, black 100%)',
          }}
        >
          {heroSlides.map((item, idx) => (
            <motion.div
              key={`sharp-desktop-${item.id}`}
              className="absolute inset-0"
              initial={false}
              animate={{
                opacity: idx === currentSlide ? 1 : 0,
                scale: idx === currentSlide ? 1 : 1.03,
              }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              aria-hidden={idx !== currentSlide}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                priority={idx === 0}
                sizes="75vw"
                className="object-cover object-center"
              />
            </motion.div>
          ))}
        </div>

        {/* DESKTOP: Green left-to-right gradient for crisp copy readability */}
        <div
          className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
          style={{
            background: `linear-gradient(
              90deg,
              rgba(11,61,46,0.96) 0%,
              rgba(11,61,46,0.84) 35%,
              rgba(11,61,46,0.45) 60%,
              rgba(11,61,46,0) 100%
            )`,
          }}
        />

        {/* DESKTOP: Soft top scrim inside Hero so transparent navbar links/icons stay crisp with no bottom line */}
        <div
          className="hidden lg:block absolute inset-x-0 top-0 h-28 z-[3] pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(8,46,34,0.72) 0%, rgba(8,46,34,0.28) 55%, rgba(8,46,34,0) 100%)',
          }}
        />

        {/* MOBILE & TABLET: Photo starts right at top under transparent navbar, with top readability fade & bottom blend */}
        <div className="relative revers lg:hidden w-full  h-[290px] sm:h-[360px] z-10 overflow-hidden bg-[#0B3D2E] after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:z-10 after:bg-[linear-gradient(to_bottom,rgba(8,46,34,0.78)_0%,rgba(8,46,34,0.34)_22%,rgba(11,61,46,0)_42%,rgba(11,61,46,0.22)_66%,rgba(11,61,46,0.72)_86%,#0B3D2E_100%)]">
          {heroSlides.map((item, idx) => (
            <motion.div
              key={`sharp-mobile-${item.id}`}
              className="absolute inset-0 pointer-events-none"
              initial={false}
              animate={{
                opacity: idx === currentSlide ? 1 : 0,
                scale: idx === currentSlide ? 1 : 1.03,
              }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              aria-hidden={idx !== currentSlide}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          ))}
        </div>

        {/* TEXT CONTENT (Below image on mobile, left side on desktop) */}
        <div className="relative z-20 w-full -mt-px lg:mt-0 bg-gradient-to-b from-[#0B3D2E] via-[#0D4635] to-[#082E22] lg:bg-none text-white">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 pt-4 sm:pt-6 pb-24 lg:pt-28 lg:pb-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slide.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="max-w-xl lg:max-w-[52%] space-y-3.5 sm:space-y-4 lg:space-y-5 text-left"
              >
                {/* Hero Badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-[#145943]/80 backdrop-blur-sm border border-[#E5B85C]/35 px-3.5 py-1.5 text-[10px] sm:text-xs font-bold tracking-wider text-[#FFFDF7]">
                  <BadgeIcon size={13} className="text-[#E5B85C] shrink-0" />
                  <span>{slide.badge}</span>
                </div>

                {/* Main Heading + Golden Highlight */}
                <h1 className="font-serif text-[28px] sm:text-4xl lg:text-[46px] xl:text-[54px] font-bold leading-[1.14] tracking-tight text-white">
                  {slide.heading}
                  <span className="block text-[#E5B85C] mt-0.5">{slide.highlight}</span>
                </h1>

                {/* Description */}
                <p className="max-w-lg text-[13.5px] sm:text-base lg:text-[17px] text-[#E6F0EC]/90 leading-relaxed">
                  {slide.description}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-1">
                  <Link
                    href={slide.ctaHref}
                    className="group inline-flex min-h-[44px] sm:min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#ECC266] to-[#D9A441] px-5 sm:px-7 text-xs sm:text-sm font-bold text-[#082E22] shadow-md shadow-black/20 hover:brightness-105 hover:-translate-y-0.5 transition-all"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href="https://wa.me/918390092632?text=Hello%20Tiranga%20Tea%20%26%20Healthy%20Snacks!%20I%20would%20like%20to%20place%20an%20order."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] sm:min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#145943]/85 hover:bg-[#196E53] backdrop-blur-sm border border-white/20 px-4 sm:px-6 text-xs sm:text-sm font-semibold text-white transition"
                  >
                    <MessageCircle size={16} className="text-[#4ADE80]" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>

                {/* Lifestyle highlights */}
                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] sm:text-xs text-[#D8EAE3]/90">
                  <span className="inline-flex items-center gap-1.5">
                    <Leaf size={13} className="text-[#6EE7B7]" />
                    <span>Fresh Tea Leaves &amp; Whole Foods</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Activity size={13} className="text-[#E5B85C]" />
                    <span>Teas, Oats, Sprouts &amp; Salads</span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Slider Arrows */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous hero slide"
          className="hidden lg:flex absolute left-4 xl:left-6 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full bg-[#0B3D2E]/85 border border-[#E5B85C]/40 text-white hover:bg-[#E5B85C] hover:text-[#082E22] transition shadow-md"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="hidden lg:flex absolute right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full bg-[#0B3D2E]/85 border border-[#E5B85C]/40 text-white hover:bg-[#E5B85C] hover:text-[#082E22] transition shadow-md"
        >
          <ChevronRight size={20} />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-14 lg:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center gap-2">
          {heroSlides.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`View slide ${idx + 1}`}
              aria-current={currentSlide === idx ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? 'w-7 bg-[#E5B85C]'
                  : 'w-2 bg-white/40 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};