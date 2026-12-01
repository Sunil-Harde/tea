'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Leaf,
  Coffee,
  CheckCircle2,
  ChevronDown,
  Star,
  Quote,
  MessageCircle,
  Truck,
  Heart,
  Copy,
  Check,
  Instagram,
  Award,
  Sun,
  Flame,
  Clock,
  Send,
  Phone,
} from 'lucide-react';
import { HeroBanner } from '@/components/HeroBanner';
import { ProductCard } from '@/components/ProductCard';
import { PureVegBadge } from '@/components/PureVegBadge';
import { HealthBenefitsSection } from '@/components/HealthBenefitsSection';
import { ProductGridSkeleton } from '@/components/ProductSkeleton';
import { Product, Category } from '@/types';
import { api } from '@/services/api';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [combos, setCombos] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [selectedBenefitSlug, setSelectedBenefitSlug] = useState('green-tea');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes, comboRes] = await Promise.all([
          api.getProducts({ limit: 20 }),
          api.getCategories(),
          api.getCombos(),
        ]);

        if (prodRes.success && prodRes.data) {
          setProducts(prodRes.data);
        }
        if (catRes.success && catRes.data) {
          setCategories(catRes.data);
        }
        if (comboRes.success && comboRes.data) {
          setCombos(comboRes.data);
        }
      } catch (err) {
        console.error('Error fetching homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter 10 products into sections
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const faqs = [
    {
      q: 'What makes Tiranga Whole Leaf Green Tea superior to regular tea bags?',
      a: 'Mass-market tea bags usually contain broken dust and fannings that have oxidized and lost their volatile essential oils. Tiranga handpicks unbroken tender two leaves and a bud at 6,500ft in the Himalayas. Our gentle unfermented processing retains up to 5x higher levels of cellular antioxidants (EGCG) without any bitter tannin aftertaste.',
    },
    {
      q: 'How is the Sprouted Moong Bhel cooked without any oil?',
      a: 'We naturally sprout whole organic green moong for 48 hours to activate living plant enzymes and maximize bioavailability. We then air-puff and roast them under low-temperature vacuum ovens. It is 100% oil-free, high in protein (14g per pack), crisp, and delightfully seasoned with Himalayan pink salt and tangy garden herbs.',
    },
    {
      q: 'Can I order directly on WhatsApp without creating an account?',
      a: 'Yes, absolutely! You can click any "Order on WhatsApp" button on our website. Your selected tea blends, snacks, and cart total are automatically formatted into a chat message. Our support team will confirm your delivery address and send you a UPI payment link or Cash on Delivery confirmation in seconds.',
    },
    {
      q: 'What are the delivery timelines and charges?',
      a: 'We ship all orders via priority express air courier within 24 hours of placement. Metro cities typically receive deliveries within 2-3 business days. All orders above ₹499 enjoy 100% FREE express shipping anywhere in India!',
    },
    {
      q: 'How should I properly brew Tiranga Himalayan Green Tea?',
      a: 'Bring fresh water to a simmer and let it cool slightly to around 80°C - 85°C (never pour rolling boiling water directly over delicate green tea leaves). Add 1 teaspoon (approx 2.5g) to your cup, steep for 2 to 3 minutes, then strain. Savor the pure golden liquor plain or with a drizzle of raw honey.',
    },
  ];

  // Instagram gallery items
  const instagramPosts = [
    {
      id: 1,
      image: '/images/products/tiranga-green-tea/main.webp',
      caption: 'Morning quietude with warm Tiranga Green Tea 🍃',
    },
    {
      id: 2,
      image: '/images/products/sprouts-bhel/main.webp',
      caption: '100% Oil-free Sprouts Bhel crunch for the 4 PM slump 🥣',
    },
    {
      id: 3,
      image: '/images/products/honey-green-tea/main.webp',
      caption: 'Wild forest honey pearls steeping golden in morning sun 🍯',
    },
    {
      id: 4,
      image: '/images/products/fresh-salad/main.webp',
      caption: 'Garden fresh antioxidant salad bowl with cold-pressed olive drizzle 🥗',
    },
    {
      id: 5,
      image: '/images/products/black-coffee/main.webp',
      caption: 'Single-estate Chikmagalur Arabica dark roast pre-workout kick ☕',
    },
    {
      id: 6,
      image: '/images/products/lemon-green-tea/main.webp',
      caption: 'Sun-dried lemon peel and high mountain green leaf harmony 🍋',
    },
  ];

  return (
    <div className="space-y-10 sm:space-y-16 lg:space-y-20 pb-16">
      {/* 1. Large Hero Slider */}
      <HeroBanner />

      {/* 2. Value Badges Grid */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          <div className="bg-white dark:bg-dark-card p-3.5 sm:p-5 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark flex items-center space-x-2.5 sm:space-x-3.5 hover:-translate-y-1 transition duration-200">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Leaf size={20} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-tea-dark dark:text-dark-text">100% Whole Leaf</h4>
              <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-dark-muted mt-0.5">Zero dust or oils</p>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-card p-3.5 sm:p-5 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark flex items-center space-x-2.5 sm:space-x-3.5 hover:-translate-y-1 transition duration-200">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#DCFCE7] dark:bg-[#1E293B] border-[1.5px] border-[#22C55E] flex items-center justify-center flex-shrink-0 shadow-xs dark:shadow-[0_0_12px_rgba(34,197,94,0.35)]">
              <PureVegBadge variant="minimal" size="sm" showText={false} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-tea-dark dark:text-dark-text">100% Pure Veg</h4>
              <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-dark-muted mt-0.5">Sattvic & certified pure</p>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-card p-3.5 sm:p-5 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark flex items-center space-x-2.5 sm:space-x-3.5 hover:-translate-y-1 transition duration-200">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-tea-amber dark:text-amber-400 flex items-center justify-center flex-shrink-0">
              <Sparkles size={20} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-tea-dark dark:text-dark-text">Oil-Free Snacks</h4>
              <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-dark-muted mt-0.5">Vacuum roasted moong</p>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-card p-3.5 sm:p-5 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark flex items-center space-x-2.5 sm:space-x-3.5 hover:-translate-y-1 transition duration-200">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Truck size={20} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-tea-dark dark:text-dark-text">Free Shipping &gt; ₹499</h4>
              <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-dark-muted mt-0.5">Dispatched in 24 hrs</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop By Category (4 Categories Only) */}
      {/* 3. Shop By Category (4 Categories Only) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-tea-gold"></span>
              <span>Explore Our Garden</span>
            </div>
            <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
              Shop by Botanical Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs sm:text-sm font-bold text-tea-forest dark:text-emerald-400 hover:text-tea-deep dark:hover:text-emerald-300 flex items-center space-x-1 group min-h-[44px]"
          >
            <span>View Full Catalog</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white dark:bg-dark-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark flex flex-col items-center animate-pulse"
              >
                <div className="w-full aspect-square rounded-xl sm:rounded-2xl bg-tea-cream/70 dark:bg-slate-800 mb-2.5 sm:mb-3.5" />
                <div className="h-4 w-24 sm:w-32 rounded-md bg-gray-200 dark:bg-slate-700" />
                <div className="h-3 w-32 sm:w-40 rounded-md bg-gray-100 dark:bg-slate-800 mt-1.5 sm:mt-2" />
                <div className="h-3 w-12 rounded-md bg-tea-mint dark:bg-slate-700 mt-2 sm:mt-2.5" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/shop?category=${cat.slug}`}
                className="group bg-white dark:bg-dark-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 border border-tea-sage/20 dark:border-dark-border hover:border-tea-gold/50 dark:hover:border-amber-500/50 shadow-card dark:shadow-card-dark hover:shadow-luxury dark:hover:shadow-luxury-dark transition-all text-center flex flex-col items-center"
              >
                <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-tea-cream/60 dark:bg-slate-800 mb-2.5 sm:mb-3.5">
                  <Image
                    src={
                      cat.image ||
                      `/images/icons/${cat.slug}.webp`
                    }
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <h3 className="font-serif font-bold text-xs sm:text-base text-tea-dark dark:text-dark-text group-hover:text-tea-forest dark:group-hover:text-emerald-400 transition line-clamp-1">
                  {cat.name}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-dark-muted mt-0.5 sm:mt-1 line-clamp-1">
                  {cat.description}
                </p>
                <span className="text-[10px] sm:text-[11px] font-bold text-tea-forest dark:text-emerald-400 mt-1.5 sm:mt-2 inline-flex items-center space-x-1 group-hover:underline">
                  <span>Shop</span>
                  <ArrowRight size={11} />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 4. Best Sellers Showcase */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-tea-gold uppercase tracking-wider">
              <Sparkles size={13} className="text-tea-gold" />
              <span>Patron Favorites</span>
            </div>
            <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop?isBestSeller=true"
            className="text-xs sm:text-sm font-bold text-tea-forest dark:text-emerald-400 hover:text-tea-deep dark:hover:text-emerald-300 flex items-center space-x-1 group min-h-[44px]"
          >
            <span>See All Bestsellers</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 5. Featured Products Showcase */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider">
              <Leaf size={13} className="text-tea-forest dark:text-emerald-400" />
              <span>Handpicked Highlights</span>
            </div>
            <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
              Featured Healthy Harvests
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs sm:text-sm font-bold text-tea-forest dark:text-emerald-400 hover:text-tea-deep dark:hover:text-emerald-300 flex items-center space-x-1 group min-h-[44px]"
          >
            <span>Browse Full Range</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 5.5 Interactive Botanical Health Benefits Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/50 dark:from-slate-900 dark:via-dark-card dark:to-slate-900 rounded-3xl p-6 sm:p-10 border border-tea-sage/20 dark:border-dark-border shadow-luxury">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <PureVegBadge variant="pill" size="sm" />
                <span className="text-xs font-bold uppercase tracking-wider text-tea-forest dark:text-emerald-400">
                  Nutritional Potency & Science
                </span>
              </div>
              <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
                Explore Botanical Health Benefits
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted mt-1 max-w-xl">
                Every tea leaf and roasted snack is backed by documented health benefits, cellular antioxidants, and natural digestive nutrition.
              </p>
            </div>

            {/* Product Switcher Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { slug: 'green-tea', label: 'Green Tea' },
                { slug: 'gulachi-green-tea', label: 'Gulachi Tea' },
                { slug: 'honey-green-tea', label: 'Honey Tea' },
                { slug: 'sprouts-bhel', label: 'Sprouts Bhel' },
                { slug: 'peanuts-jaggery-laddu', label: 'Peanut Laddu' },
                { slug: 'healthy-oats', label: 'Healthy Oats' },
                { slug: 'fresh-salad', label: 'Fresh Salad' },
              ].map((tab) => (
                <button
                  key={tab.slug}
                  onClick={() => setSelectedBenefitSlug(tab.slug)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition min-h-[44px] flex items-center ${
                    selectedBenefitSlug === tab.slug
                      ? 'emerald-gradient-bg text-white shadow-sm shadow-emerald-500/20'
                      : 'bg-white/80 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:text-tea-forest dark:hover:text-emerald-400 border border-tea-sage/20 dark:border-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <HealthBenefitsSection
            productSlugOrName={selectedBenefitSlug}
            showHeader={false}
          />
        </div>
      </section>

      {/* 6. Farm-To-Cup Freshness Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-tea-forest to-emerald-900 text-white p-6 sm:p-10 shadow-luxury border border-tea-gold/30">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-tea-goldLight uppercase tracking-wider">
                <Sparkles size={14} className="text-tea-gold" />
                <span>Direct From Origin • Near Rankala, Kolhapur</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Handcrafted Whole-Leaf Teas & Oil-Free Healthy Snacks
              </h3>
              <p className="text-xs sm:text-sm text-tea-cream/80 max-w-xl">
                Experience pure mountain unfermented green teas and vacuum-roasted sprouted snacks. Enjoy 100% Free Express Delivery on all orders above ₹499!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/shop"
                className="px-8 py-3.5 rounded-full gold-gradient-bg text-tea-dark font-bold text-xs uppercase tracking-wider transition shadow-gold hover:shadow-lg"
              >
                Shop Fresh Harvest
              </Link>
              <a
                href="https://wa.me/918390092632"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition flex items-center space-x-1.5"
              >
                <Phone size={14} className="text-emerald-400" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Healthy Lifestyle Banner & Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-tea-dark text-white overflow-hidden border border-tea-gold/30 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Story Text */}
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-tea-goldLight uppercase tracking-widest">
                <Leaf size={14} className="text-tea-gold" />
                <span>The Tiranga Philosophy</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-serif font-bold leading-tight">
                From High Mountain Mist to Your Afternoon Tea Cup
              </h2>

              <p className="text-xs sm:text-sm text-tea-cream/80 leading-relaxed font-sans">
                True wellness is uncomplicated. We work directly with small regenerative tea growers in the Kangra & Darjeeling valleys who harvest leaves at dawn when essential catechins peak.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 size={18} className="text-tea-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Cold Unfermented Leaf</h4>
                    <p className="text-[11px] text-tea-cream/60">Locks in 320mg catechins per cup</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 size={18} className="text-tea-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Zero Added Preservatives</h4>
                    <p className="text-[11px] text-tea-cream/60">Sun-dried real citrus peel & honey</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 size={18} className="text-tea-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Vacuum Roasting Tech</h4>
                    <p className="text-[11px] text-tea-cream/60">Crispy sprouts without 1 drop of oil</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 size={18} className="text-tea-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Food-Grade Gold Foil Tins</h4>
                    <p className="text-[11px] text-tea-cream/60">Protects garden fragrance for 12 mos</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="px-6 py-3 rounded-full gold-gradient-bg text-tea-dark font-bold text-xs hover:shadow-gold transition"
                >
                  Read Our Full Story
                </Link>
                <Link
                  href="/shop?category=healthy-snacks"
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition"
                >
                  Discover Sprouts Bhel
                </Link>
              </div>
            </div>

            {/* Visual Image */}
            <div className="relative min-h-[350px] lg:min-h-full">
              <Image
                src="/images/banners/lifestyle-story.webp"
                alt="Artisanal Tea Preparation"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tea-dark/80 via-transparent to-transparent lg:hidden" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Why Choose Us (4 Core Health Pillars) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider mb-2">
            <Award size={14} className="text-tea-forest dark:text-emerald-400" />
            <span>Pure Promise</span>
          </div>
          <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
            Why Discerning Tea Drinkers Choose Tiranga
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-muted mt-2">
            Every leaf and snack is crafted with uncompromising standards of organic purity, nutritional potency, and authentic flavor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark hover:shadow-luxury dark:hover:shadow-luxury-dark transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center font-bold">
              <Leaf size={24} />
            </div>
            <h3 className="font-serif font-bold text-base text-tea-dark dark:text-dark-text">100% Whole Himalayan Leaf</h3>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              We never use machine-crushed tea dust or fannings. Only tender two leaves and a bud, retaining maximum antioxidant catechins.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark hover:shadow-luxury dark:hover:shadow-luxury-dark transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-tea-amber dark:text-amber-400 flex items-center justify-center font-bold">
              <ShieldCheck size={24} />
            </div>
            <h3 className="font-serif font-bold text-base text-tea-dark dark:text-dark-text">Whole-Leaf Pure Goodness</h3>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              Each seasonal harvest is naturally unfermented and free of artificial colors, preservatives, or sweeteners. Pure botanical wellness.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark hover:shadow-luxury dark:hover:shadow-luxury-dark transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center font-bold">
              <Sun size={24} />
            </div>
            <h3 className="font-serif font-bold text-base text-tea-dark dark:text-dark-text">Zero-Oil Vacuum Roasting</h3>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              Our sprouted moong snacks are air-puffed and roasted under vacuum technology. Crispy chaat flavor with 0% trans fat or refined oil.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark hover:shadow-luxury dark:hover:shadow-luxury-dark transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-tea-amber dark:text-amber-400 flex items-center justify-center font-bold">
              <Truck size={24} />
            </div>
            <h3 className="font-serif font-bold text-base text-tea-dark dark:text-dark-text">Farm Direct Freshness</h3>
            <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
              Packed in moisture-barrier gold foil tins within 48 hours of harvest and air-shipped directly to your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Combo Offers & Gift Sets */}
      {combos.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-amber-50 via-white to-tea-mint/40 dark:from-slate-900 dark:via-dark-card dark:to-slate-900 rounded-3xl p-6 sm:p-10 border border-tea-gold/30 dark:border-amber-500/30 shadow-card dark:shadow-card-dark">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold text-tea-amber dark:text-amber-400 uppercase tracking-wider block">
                  Curated Gift Collections
                </span>
                <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
                  Wellness Bundles & Combo Sets
                </h2>
                <p className="text-xs text-gray-600 dark:text-dark-muted mt-1">
                  Save up to 30% with bundled teas, healthy roasted snacks, and free luxury brass strainers.
                </p>
              </div>
              <Link
                href="/shop?isCombo=true"
                className="px-5 py-3 rounded-full bg-tea-forest text-white text-xs font-bold hover:bg-tea-deep transition self-start sm:self-auto min-h-[44px] flex items-center"
              >
                View All Bundles
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {combos.map((combo) => (
                <ProductCard key={combo._id} product={combo} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1 text-tea-amber mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-tea-amber" />
            ))}
          </div>
          <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
            Cherished by 50,000+ Tea Enthusiasts
          </h2>
          <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">
            Real feedback from verified tea lovers and mindful snackers across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark space-y-4 relative">
            <Quote className="text-tea-gold/30 absolute top-4 right-4" size={32} />
            <div className="flex items-center space-x-1 text-tea-amber">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-tea-amber" />
              ))}
            </div>
            <p className="text-xs text-gray-600 dark:text-dark-muted leading-relaxed italic">
              “The Tiranga Himalayan Green Tea has completely replaced my morning coffee. There is zero bitter aftertaste, and the leaves stay fragrant even on the second infusion. Truly royal quality!”
            </p>
            <div className="flex items-center space-x-3 pt-2 border-t border-gray-100 dark:border-dark-border">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center">
                RS
              </div>
              <div>
                <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text">Radhika Sengupta</h4>
                <span className="text-[10px] text-gray-400 dark:text-gray-500">Kolkata, Verified Buyer</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark space-y-4 relative">
            <Quote className="text-tea-gold/30 absolute top-4 right-4" size={32} />
            <div className="flex items-center space-x-1 text-tea-amber">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-tea-amber" />
              ))}
            </div>
            <p className="text-xs text-gray-600 dark:text-dark-muted leading-relaxed italic">
              “The Sprouted Moong Bhel is unbelievable! You honestly cannot tell it has zero oil. Super crunchy, tangy, and keeps me full throughout my 4 PM work hunger pangs. Ordered 4 more packs!”
            </p>
            <div className="flex items-center space-x-3 pt-2 border-t border-gray-100 dark:border-dark-border">
              <div className="w-8 h-8 rounded-full bg-tea-mint dark:bg-emerald-950 text-tea-forest dark:text-emerald-300 font-bold text-xs flex items-center justify-center">
                VK
              </div>
              <div>
                <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text">Vikram Kulkarni</h4>
                <span className="text-[10px] text-gray-400 dark:text-gray-500">Pune, Verified Buyer</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-card dark:shadow-card-dark space-y-4 relative">
            <Quote className="text-tea-gold/30 absolute top-4 right-4" size={32} />
            <div className="flex items-center space-x-1 text-tea-amber">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-tea-amber" />
              ))}
            </div>
            <p className="text-xs text-gray-600 dark:text-dark-muted leading-relaxed italic">
              “Ordering on WhatsApp took less than 20 seconds. Package arrived in Mumbai in 2 days in beautiful green tins. The Sun-Dried Lemon Tea with raw honey is divine for sore throats!”
            </p>
            <div className="flex items-center space-x-3 pt-2 border-t border-gray-100 dark:border-dark-border">
              <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold text-xs flex items-center justify-center">
                AM
              </div>
              <div>
                <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text">Ananya Mehta</h4>
                <span className="text-[10px] text-gray-400 dark:text-gray-500">Mumbai, Verified Buyer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Instagram Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider mb-1">
            <Instagram size={14} className="text-tea-forest dark:text-emerald-400" />
            <span>Follow Our Community</span>
          </div>
          <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
            @tirangatea on Instagram
          </h2>
          <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">
            Tag #MindfulSip to be featured in our organic tea ritual gallery.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-slate-800 border border-tea-sage/20 dark:border-dark-border shadow-xs block"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-tea-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center text-white">
                <Instagram size={22} className="text-tea-gold mb-1" />
                <p className="text-[10px] line-clamp-2 leading-tight">{post.caption}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 12. Interactive FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider block">
            Common Inquiries
          </span>
          <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-dark-card rounded-2xl border border-tea-sage/20 dark:border-dark-border overflow-hidden shadow-xs transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between space-x-4 hover:bg-tea-cream/40 dark:hover:bg-slate-800 transition min-h-[44px]"
                >
                  <span className="text-xs sm:text-sm font-bold text-tea-dark dark:text-dark-text">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-tea-forest dark:text-emerald-400 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs text-gray-600 dark:text-dark-muted leading-relaxed border-t border-gray-100 dark:border-dark-border pt-3 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 13. Newsletter Subscription Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-dark-card rounded-3xl p-8 sm:p-12 border border-tea-sage/30 dark:border-dark-border shadow-luxury text-center space-y-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center mx-auto mb-2">
            <Send size={20} />
          </div>

          <h2 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text">
            Join the Mindful Sip Club
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-muted max-w-md mx-auto">
            Subscribe for seasonal Himalayan flush alerts, healthy ayurvedic recipes, and mindful lifestyle guides.
          </p>

          {newsletterSubscribed ? (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 inline-flex items-center space-x-2">
              <CheckCircle2 size={18} />
              <span>Welcome to the club! Check your inbox for your welcome wellness guide.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-dark-border dark:bg-slate-800 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-tea-forest text-tea-dark min-h-[44px]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-tea-forest hover:bg-tea-deep text-white font-bold text-xs uppercase tracking-wider transition shadow-sm min-h-[44px] flex items-center justify-center"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="text-[10px] text-gray-400 dark:text-gray-500">Zero spam. Only pure harvest updates & secret wellness discounts.</p>
        </div>
      </section>

      {/* 14. Final Call to Action with WhatsApp Order Redirect */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="emerald-gradient-bg text-white rounded-3xl p-8 sm:p-14 text-center space-y-5 border border-tea-gold/30 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-tea-goldLight text-xs font-bold tracking-widest uppercase">
              ✨ Experience Pure Living ✨
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold">
              Begin Your Mindful Health Sip Today
            </h2>
            <p className="text-xs sm:text-sm text-tea-cream/80 max-w-lg mx-auto leading-relaxed">
              Enjoy unfermented mountain whole leaf green teas and crispy sprouted snacks with 100% Free Express Delivery on orders over ₹499.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop"
                className="px-8 py-3.5 rounded-full gold-gradient-bg text-tea-dark font-bold text-xs uppercase tracking-wider hover:shadow-gold transition"
              >
                Explore All Teas & Snacks
              </Link>
              <a
                href="https://wa.me/918390092632"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition flex items-center space-x-2"
              >
                <MessageCircle size={15} />
                <span>Quick WhatsApp Help</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
