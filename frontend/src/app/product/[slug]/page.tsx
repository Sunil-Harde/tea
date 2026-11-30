'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import {
  Star,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Leaf,
  Clock,
  Thermometer,
  Coffee,
  Check,
  Sparkles,
  MessageCircle,
  ChevronRight,
  Share2,
  Copy,
  Zap,
  AlertTriangle,
  MapPin,
  Plus,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { PureVegBadge } from '@/components/PureVegBadge';
import { HealthBenefitsSection } from '@/components/HealthBenefitsSection';
import { Product } from '@/types';
import { api } from '@/services/api';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const { addToCart, setIsCartOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'benefits' | 'brewing' | 'ingredients' | 'nutrition'>('benefits');

  // Pincode check
  const [checkPin, setCheckPin] = useState('');
  const [pinResult, setPinResult] = useState('');

  // Share Toast
  const [shareToast, setShareToast] = useState('');

  // Review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.getProductBySlug(slug);
        if (res.success && res.data) {
          setProduct(res.data);
          setRelated(res.related || []);
          if (res.data.defaultWeight) {
            setSelectedWeight(res.data.defaultWeight);
          } else if (res.data.weightOptions?.[0]) {
            setSelectedWeight(res.data.weightOptions[0].weight);
          }

          // Manage Recently Viewed Products in localStorage
          try {
            const rawStored = localStorage.getItem('tiranga_recently_viewed');
            let storedList: Product[] = rawStored ? JSON.parse(rawStored) : [];
            // Filter out current and keep max 5
            storedList = storedList.filter((p) => p._id !== res.data._id);
            setRecentlyViewed(storedList.slice(0, 4));
            storedList.unshift(res.data);
            localStorage.setItem('tiranga_recently_viewed', JSON.stringify(storedList.slice(0, 8)));
          } catch (e) {
            console.error('Storage error', e);
          }
        }
      } catch (err) {
        console.error('Failed to fetch product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkPin || checkPin.length < 3) return;
    if (checkPin.startsWith('416')) {
      setPinResult('🚀 Kolhapur Local Express: Same-Day Delivery from Rankala Atelier!');
    } else if (checkPin.startsWith('400') || checkPin.startsWith('411') || checkPin.startsWith('41')) {
      setPinResult('⚡ Western Maharashtra Express: Dispatched today, arrives in 1-2 business days.');
    } else {
      setPinResult('📦 Pan-India Express Delivery: Arrives in 2-4 business days via BlueDart.');
    }
  };

  const handleShareProduct = () => {
    if (typeof window !== 'undefined') {
      const url = window.location.href;
      if (navigator.share) {
        navigator.share({
          title: product?.name || 'Tiranga Tea',
          text: `Check out ${product?.name} from Tiranga Tea & Healthy Snacks!`,
          url,
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(url);
        setShareToast('Product link copied to clipboard!');
        setTimeout(() => setShareToast(''), 3000);
      }
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse space-y-8">
        <div className="h-6 w-48 bg-gray-200 rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-[450px] bg-gray-200 rounded-3xl"></div>
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-12 bg-gray-200 rounded w-1/3"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-tea-dark">Product Not Found</h2>
        <p className="text-gray-500 text-sm">The tea blend you are looking for may have sold out or been updated.</p>
        <Link href="/shop" className="inline-block px-6 py-2.5 bg-tea-forest text-white rounded-full text-xs font-bold">
          Return to Shop
        </Link>
      </div>
    );
  }

  const activeWeightOpt =
    product.weightOptions?.find((w) => w.weight === selectedWeight) ||
    product.weightOptions?.[0];

  const currentPrice = activeWeightOpt ? activeWeightOpt.price : product.price;
  const currentDiscountPrice = activeWeightOpt ? activeWeightOpt.discountPrice : product.discountPrice;
  const discountPercent = Math.round(((currentPrice - currentDiscountPrice) / currentPrice) * 100);

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, selectedWeight, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(product, selectedWeight, quantity);
    router.push('/checkout');
  };

  const handleWhatsAppOrder = () => {
    const text = `Hello *Tiranga Tea Team*! 🍃\n\nI want to order:\n*${product.name}*\n- Size: *${selectedWeight}*\n- Quantity: *${quantity}*\n- Price: *₹${currentDiscountPrice * quantity}*\n\nPlease confirm availability and assist with my order dispatch!`;
    const url = `https://wa.me/918390092632?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  // Frequently Bought Together Helper
  const bundleCompanion = related.length > 0 ? related[0] : null;
  const handleAddBundleToCart = () => {
    if (!bundleCompanion) return;
    addToCart(product, selectedWeight, 1);
    addToCart(bundleCompanion, bundleCompanion.defaultWeight || '100 ml', 1);
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 3000);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    setReviewSubmitting(true);
    try {
      const res = await api.addProductReview(product._id, {
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      if (res.success) {
        setReviewSuccess(true);
        setReviewComment('');
        const updated = await api.getProductBySlug(slug);
        if (updated.success) setProduct(updated.data);
      }
    } catch (err: any) {
      alert(err.message || 'Please log in to submit a review');
    } finally {
      setReviewSubmitting(false);
    }
  };

  const isFavorited = isInWishlist(product._id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Toast Notification */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 p-3.5 bg-tea-dark text-white text-xs font-bold rounded-2xl shadow-luxury flex items-center space-x-2 animate-slide-up">
          <Check size={16} className="text-tea-gold" />
          <span>{shareToast}</span>
        </div>
      )}

      {/* Breadcrumbs & Share */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <nav className="flex items-center space-x-2">
          <Link href="/" className="hover:text-tea-forest">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-tea-forest">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-tea-dark font-medium truncate max-w-xs">{product.name}</span>
        </nav>

        <button
          onClick={handleShareProduct}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-gray-200 hover:border-tea-forest text-gray-600 hover:text-tea-forest transition"
        >
          <Share2 size={13} />
          <span>Share</span>
        </button>
      </div>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Left: Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-tea-cream/60 border border-tea-sage/20 shadow-luxury">
            <Image
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              fill
              priority
              className="object-cover object-center"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 z-10 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Save {discountPercent}%
              </span>
            )}
            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-md text-gray-500 hover:text-red-500 hover:scale-110 transition"
            >
              <Heart size={18} className={isFavorited ? 'fill-red-500 text-red-500' : ''} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-tea-gold shadow-gold scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Purchase Form */}
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="text-tea-forest dark:text-emerald-400">
                {typeof product.category === 'object' ? product.category.name : 'Tea'}
              </span>
              <span className="text-gray-300 dark:text-slate-600">•</span>
              <PureVegBadge size="md" variant="pill" />
              <span className="text-gray-300 dark:text-slate-600">•</span>

              {isOutOfStock ? (
                <span className="text-red-700 bg-red-100 dark:bg-red-950/60 dark:text-red-300 border border-transparent dark:border-red-500/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                  Sold Out / Restocking
                </span>
              ) : isLowStock ? (
                <span className="text-amber-800 bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 border border-transparent dark:border-amber-500/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold animate-pulse">
                  🔥 Hurry! Only {product.stock} units left
                </span>
              ) : (
                <span className="text-emerald-800 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-600/50 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                  ✓ Fresh In Stock & Ready to Dispatch
                </span>
              )}
            </div>

            <h1 className="title-section sm:text-4xl font-serif font-bold text-tea-dark dark:text-dark-text tracking-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center space-x-2 mt-2">
              <div className="flex items-center space-x-0.5 text-tea-amber">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(product.rating) ? 'fill-tea-amber' : 'text-gray-300 dark:text-slate-600'}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-tea-dark dark:text-dark-text">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-gray-400 dark:text-dark-muted">({product.numReviews} patron reviews)</span>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="p-4 rounded-2xl bg-white dark:bg-dark-card border border-tea-sage/20 dark:border-dark-border shadow-xs flex items-baseline justify-between">
            <div>
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-bold text-tea-forest dark:text-emerald-400">
                  ₹{currentDiscountPrice}
                </span>
                {currentPrice > currentDiscountPrice && (
                  <span className="text-base text-gray-400 line-through">
                    ₹{currentPrice}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full">
                    Save ₹{currentPrice - currentDiscountPrice} ({discountPercent}%)
                  </span>
                )}
              </div>
              <span className="text-[11px] text-gray-500 dark:text-dark-muted block mt-1">
                Inclusive of all taxes. Free express delivery on orders &gt; ₹499.
              </span>
            </div>
          </div>

          {/* Short description */}
          <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted leading-relaxed font-sans">
            {product.description}
          </p>

          {/* Weight variant options */}
          {product.weightOptions && product.weightOptions.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-tea-dark dark:text-dark-text uppercase tracking-wider block">
                Select Package Size:
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.weightOptions.map((opt) => (
                  <button
                    key={opt.weight}
                    type="button"
                    onClick={() => setSelectedWeight(opt.weight)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition border flex items-center space-x-2 ${
                      selectedWeight === opt.weight
                        ? 'emerald-gradient-bg text-white border-tea-gold shadow-gold font-bold'
                        : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:border-tea-sage'
                    }`}
                  >
                    <span>{opt.weight}</span>
                    <span className="text-[10px] opacity-80">(₹{opt.discountPrice})</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Stepper & Add to Cart */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-3">
              {/* Stepper */}
              <div className="flex items-center border border-gray-300 dark:border-slate-700 rounded-xl bg-white dark:bg-dark-card px-2 py-1.5 shadow-xs min-h-[44px]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2.5 py-1 text-gray-500 dark:text-slate-300 hover:text-tea-dark font-bold text-sm"
                  disabled={isOutOfStock}
                >
                  -
                </button>
                <span className="px-3 text-sm font-bold text-tea-dark dark:text-dark-text">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-2.5 py-1 text-gray-500 dark:text-slate-300 hover:text-tea-dark font-bold text-sm"
                  disabled={isOutOfStock}
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1 min-h-[46px] py-3 px-6 emerald-gradient-bg text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl hover:shadow-gold dark:hover:shadow-glow-green transition flex items-center justify-center space-x-2 disabled:opacity-50 active:scale-95 select-none"
              >
                {isOutOfStock ? (
                  <span>Out of Stock</span>
                ) : added ? (
                  <>
                    <Check size={18} className="stroke-[3]" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} className="text-tea-goldLight" />
                    <span>Add to Cart (₹{currentDiscountPrice * quantity})</span>
                  </>
                )}
              </button>
            </div>

            {/* Buy Now & WhatsApp Quick Order */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className="min-h-[44px] py-3 px-4 gold-gradient-bg text-tea-dark font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition text-center disabled:opacity-50 active:scale-95 select-none"
              >
                ⚡ Instant Buy Now
              </button>

              <button
                onClick={handleWhatsAppOrder}
                className="min-h-[44px] py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl transition flex items-center justify-center space-x-1.5 active:scale-95 select-none"
              >
                <MessageCircle size={16} />
                <span>Order on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Pincode Delivery Availability Checker */}
          <div className="p-4 rounded-2xl bg-tea-cream/60 dark:bg-dark-card border border-tea-sage/20 dark:border-dark-border space-y-2 text-xs">
            <span className="font-bold text-tea-dark dark:text-dark-text block">Check Delivery Turnaround</span>
            <form onSubmit={handlePincodeCheck} className="flex space-x-2">
              <input
                type="text"
                placeholder="Enter 6-digit Pincode"
                maxLength={6}
                value={checkPin}
                onChange={(e) => setCheckPin(e.target.value)}
                className="p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 font-mono text-xs w-48 focus:ring-1 focus:ring-tea-forest min-h-[44px]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-tea-dark dark:bg-emerald-700 hover:bg-tea-forest text-white rounded-xl font-bold text-xs transition min-h-[44px]"
              >
                Check
              </button>
            </form>
            {pinResult && (
              <p className="text-emerald-800 dark:text-emerald-400 font-semibold text-[11px] animate-fade-in">
                {pinResult}
              </p>
            )}
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 dark:border-slate-800 text-center text-[11px] text-gray-600 dark:text-dark-muted">
            <div className="p-2.5 rounded-xl bg-tea-mint/40 dark:bg-emerald-950/60 border border-tea-sage/15 dark:border-emerald-800/30 flex flex-col items-center">
              <Truck size={16} className="text-tea-forest dark:text-emerald-400 mb-1" />
              <span className="dark:text-tea-cream font-medium">Ships in 24h</span>
            </div>
            <div className="p-2.5 rounded-xl bg-tea-mint/40 dark:bg-emerald-950/60 border border-tea-sage/15 dark:border-emerald-800/30 flex flex-col items-center">
              <ShieldCheck size={16} className="text-tea-forest dark:text-emerald-400 mb-1" />
              <span className="dark:text-tea-cream font-medium">100% Organic</span>
            </div>
            <div className="p-2.5 rounded-xl bg-tea-mint/40 dark:bg-emerald-950/60 border border-tea-sage/15 dark:border-emerald-800/30 flex flex-col items-center">
              <Coffee size={16} className="text-tea-forest dark:text-emerald-400 mb-1" />
              <span className="dark:text-tea-cream font-medium">Air-Sealed Tin</span>
            </div>
          </div>
        </div>
      </div>

      {/* 1. HEALTH BENEFITS SECTION FOR THIS PRODUCT */}
      <HealthBenefitsSection
        productSlugOrName={product.slug || product.name}
        showHeader={true}
        className="py-4"
      />

      {/* Frequently Bought Together Bundle Card */}
      {bundleCompanion && (
        <div className="bg-gradient-to-r from-tea-cream to-white dark:from-dark-card dark:to-slate-900 rounded-3xl border border-tea-sage/30 dark:border-dark-border p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center space-x-2">
            <Sparkles size={18} className="text-tea-gold" />
            <h3 className="font-serif font-bold text-base text-tea-dark dark:text-dark-text">
              Frequently Bought Together
            </h3>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden relative bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-xs flex-shrink-0">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              </div>

              <span className="text-tea-forest dark:text-emerald-400 font-bold text-xl">+</span>

              <div className="w-20 h-20 rounded-2xl overflow-hidden relative bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-xs flex-shrink-0">
                <img src={bundleCompanion.images[0]} alt={bundleCompanion.name} className="w-full h-full object-cover" />
              </div>

              <div className="text-xs">
                <span className="font-bold text-tea-dark dark:text-dark-text block">
                  {product.name} + {bundleCompanion.name}
                </span>
                <span className="text-gray-500 dark:text-dark-muted text-[11px]">
                  Pure Mountain Tea + Roasted Sprouted Snack Pairing
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs">
              <div>
                <span className="text-gray-400 dark:text-slate-500 line-through block">
                  ₹{currentPrice + bundleCompanion.price}
                </span>
                <span className="text-xl font-bold text-tea-forest dark:text-emerald-400">
                  ₹{currentDiscountPrice + bundleCompanion.discountPrice}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddBundleToCart}
                className="px-5 py-3 gold-gradient-bg text-tea-dark font-bold rounded-xl shadow-xs hover:opacity-95 transition flex items-center space-x-1.5"
              >
                <Plus size={15} />
                <span>{bundleAdded ? 'Bundle Added!' : 'Add Both to Cart'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accordion / Tabs: Health Benefits, Brewing Guide, Ingredients, Nutrition */}
      <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex border-b border-gray-200 dark:border-slate-800 overflow-x-auto space-x-6 text-xs sm:text-sm font-bold">
          <button
            onClick={() => setActiveTab('benefits')}
            className={`pb-3 border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'benefits'
                ? 'border-tea-forest dark:border-emerald-400 text-tea-forest dark:text-emerald-400'
                : 'border-transparent text-gray-400 dark:text-slate-400 hover:text-gray-600 dark:hover:text-slate-200'
            }`}
          >
            <Leaf size={16} />
            <span>Health Benefits</span>
          </button>

          <button
            onClick={() => setActiveTab('brewing')}
            className={`pb-3 border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'brewing'
                ? 'border-tea-forest dark:border-emerald-400 text-tea-forest dark:text-emerald-400'
                : 'border-transparent text-gray-400 dark:text-slate-400 hover:text-gray-600 dark:hover:text-slate-200'
            }`}
          >
            <Clock size={16} />
            <span>Brewing Ritual</span>
          </button>

          <button
            onClick={() => setActiveTab('ingredients')}
            className={`pb-3 border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'ingredients'
                ? 'border-tea-forest dark:border-emerald-400 text-tea-forest dark:text-emerald-400'
                : 'border-transparent text-gray-400 dark:text-slate-400 hover:text-gray-600 dark:hover:text-slate-200'
            }`}
          >
            <Sparkles size={16} />
            <span>Ingredients</span>
          </button>

          <button
            onClick={() => setActiveTab('nutrition')}
            className={`pb-3 border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'nutrition'
                ? 'border-tea-forest dark:border-emerald-400 text-tea-forest dark:text-emerald-400'
                : 'border-transparent text-gray-400 dark:text-slate-400 hover:text-gray-600 dark:hover:text-slate-200'
            }`}
          >
            <ShieldCheck size={16} />
            <span>Nutrition Facts</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="pt-2 text-xs sm:text-sm leading-relaxed text-gray-600 dark:text-dark-muted">
          {activeTab === 'benefits' && (
            <div className="space-y-3">
              <h4 className="font-bold text-tea-dark dark:text-dark-text text-base">Key Botanical Benefits:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(product.benefits || [
                  'Rich in natural EGCG polyphenols for cellular protection',
                  'Accelerates healthy metabolic fat oxidation',
                  'Calm, focused alertness powered by balanced L-theanine',
                  'Improves gut digestion and reduces acidity',
                ]).map((b, i) => (
                  <li key={i} className="flex items-start space-x-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center flex-shrink-0 text-xs mt-0.5 font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700 dark:text-dark-text">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'brewing' && (
            <div className="space-y-4">
              <h4 className="font-bold text-tea-dark dark:text-dark-text text-base">The Perfect Steeping Guide:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-tea-mint/50 dark:bg-slate-800/80 border border-tea-sage/20 dark:border-slate-700 text-center">
                  <Thermometer size={20} className="mx-auto text-tea-forest dark:text-emerald-400 mb-1" />
                  <span className="text-[10px] text-gray-500 dark:text-dark-muted uppercase font-bold block">Water Temperature</span>
                  <span className="font-bold text-tea-dark dark:text-dark-text text-sm">{product.brewingGuide?.temperature || '85°C'}</span>
                </div>
                <div className="p-4 rounded-2xl bg-tea-mint/50 dark:bg-slate-800/80 border border-tea-sage/20 dark:border-slate-700 text-center">
                  <Clock size={20} className="mx-auto text-tea-forest dark:text-emerald-400 mb-1" />
                  <span className="text-[10px] text-gray-500 dark:text-dark-muted uppercase font-bold block">Steeping Time</span>
                  <span className="font-bold text-tea-dark dark:text-dark-text text-sm">{product.brewingGuide?.brewTime || '2 - 3 Mins'}</span>
                </div>
                <div className="p-4 rounded-2xl bg-tea-mint/50 dark:bg-slate-800/80 border border-tea-sage/20 dark:border-slate-700 text-center">
                  <Coffee size={20} className="mx-auto text-tea-forest dark:text-emerald-400 mb-1" />
                  <span className="text-[10px] text-gray-500 dark:text-dark-muted uppercase font-bold block">Leaf Proportion</span>
                  <span className="font-bold text-tea-dark dark:text-dark-text text-sm">{product.brewingGuide?.servings || '1 tsp (2.5g) / 200ml'}</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 dark:text-dark-muted bg-tea-cream/60 dark:bg-slate-800/60 p-4 rounded-xl border border-tea-sage/20 dark:border-slate-700">
                💡 <strong>Master Sommelier Tip:</strong> Never pour rolling boiling water directly over tender green tea leaves as it scalds the delicate antioxidants. Allow boiled water to rest for 1 minute before pouring.
              </p>
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="space-y-3">
              <h4 className="font-bold text-tea-dark dark:text-dark-text text-base">100% Sourced from Nature:</h4>
              <div className="flex flex-wrap gap-2">
                {(product.ingredients || ['Himalayan Green Tea Leaves', 'Sun-Dried Lemon Rind']).map((ing, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-full bg-tea-mint dark:bg-emerald-950/70 text-tea-forest dark:text-emerald-300 font-semibold text-xs border border-tea-sage/30 dark:border-emerald-700/50">
                    🍃 {ing}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-500 dark:text-dark-muted mt-2">
                Zero artificial colors, zero synthetic fragrances, zero preservatives. Non-GMO, vegan and gluten-free.
              </p>
            </div>
          )}

          {activeTab === 'nutrition' && (
            <div className="space-y-3">
              <h4 className="font-bold text-tea-dark dark:text-dark-text text-base">Nutritional Profile:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-tea-cream dark:bg-slate-800/80 border border-tea-sage/20 dark:border-slate-700">
                  <span className="text-[10px] text-gray-500 dark:text-dark-muted block uppercase font-bold">Energy</span>
                  <span className="font-bold text-tea-dark dark:text-dark-text">{product.nutrition?.calories || '0 - 2 kcal'}</span>
                </div>
                <div className="p-4 rounded-2xl bg-tea-cream dark:bg-slate-800/80 border border-tea-sage/20 dark:border-slate-700">
                  <span className="text-[10px] text-gray-500 dark:text-dark-muted block uppercase font-bold">Caffeine</span>
                  <span className="font-bold text-tea-dark dark:text-dark-text">{product.nutrition?.caffeine || 'Low (15-20mg)'}</span>
                </div>
                <div className="p-4 rounded-2xl bg-tea-cream dark:bg-slate-800/80 border border-tea-sage/20 dark:border-slate-700">
                  <span className="text-[10px] text-gray-500 dark:text-dark-muted block uppercase font-bold">Bioactive Antioxidants</span>
                  <span className="font-bold text-tea-dark dark:text-dark-text">{product.nutrition?.antioxidants || 'High Polyphenols'}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Customer Reviews & Form */}
      <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-tea-dark dark:text-dark-text">
              Patron Reviews & Experiences
            </h3>
            <p className="text-xs text-gray-500 dark:text-dark-muted mt-0.5">
              Based on {product.reviews?.length || product.numReviews} verified reviews
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-3xl font-serif font-bold text-tea-forest dark:text-emerald-400">
              {product.rating.toFixed(1)}
            </span>
            <div className="flex items-center space-x-1 text-tea-amber">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-tea-amber" />
              ))}
            </div>
          </div>
        </div>

        {/* Existing Reviews */}
        <div className="space-y-4">
          {product.reviews && product.reviews.length > 0 ? (
            product.reviews.map((r, i) => (
              <div key={i} className="p-4 rounded-2xl bg-tea-cream/30 dark:bg-slate-800/50 border border-tea-sage/10 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-tea-dark dark:text-dark-text">{r.name}</span>
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/50 px-2 py-0.5 rounded-full font-semibold">
                      Verified Buyer
                    </span>
                  </div>
                  <div className="flex text-tea-amber">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        size={12}
                        className={idx < r.rating ? 'fill-tea-amber' : 'text-gray-300 dark:text-slate-600'}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-dark-muted leading-relaxed">{r.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-500 dark:text-dark-muted italic">Be the first to leave a review for this freshly harvested blend!</p>
          )}
        </div>

        {/* Add Review Form */}
        <form onSubmit={handleReviewSubmit} className="pt-6 border-t border-gray-100 dark:border-slate-800 space-y-4">
          <h4 className="font-serif font-bold text-base text-tea-dark dark:text-dark-text">Leave Your Review</h4>
          {reviewSuccess && (
            <p className="text-xs text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-50 dark:bg-emerald-950/60 p-3 rounded-xl border border-emerald-200 dark:border-emerald-700/50">
              Thank you for sharing your experience! Your review is now live. ✨
            </p>
          )}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-gray-500 dark:text-dark-muted">Your Rating:</span>
            <div className="flex space-x-1 text-tea-amber cursor-pointer">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setReviewRating(star)}
                  className="hover:scale-125 transition"
                >
                  <Star
                    size={20}
                    className={star <= reviewRating ? 'fill-tea-amber' : 'text-gray-300 dark:text-slate-600'}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <textarea
              required
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Describe aroma, taste notes, packaging, and wellness benefits..."
              className="w-full p-3.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-tea-forest"
            />
          </div>
          <button
            type="submit"
            disabled={reviewSubmitting}
            className="px-6 py-2.5 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition disabled:opacity-50"
          >
            {reviewSubmitting ? 'Posting Review...' : 'Submit Review'}
          </button>
        </form>
      </div>

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <div className="space-y-4 sm:space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg sm:text-2xl font-serif font-bold text-tea-dark dark:text-dark-text">
              Recently Viewed Blends
            </h3>
            <span className="text-xs text-gray-400 dark:text-dark-muted">Your personalized trail</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {recentlyViewed.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        </div>
      )}

      {/* Related Products Carousel */}
      {related.length > 0 && (
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg sm:text-2xl font-serif font-bold text-tea-dark dark:text-dark-text">
              You May Also Savor
            </h3>
            <Link href="/shop" className="text-xs font-bold text-tea-forest dark:text-emerald-400 hover:underline">
              View All Blends
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {related.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        </div>
      )}

      {/* Sticky Mobile Add to Cart Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-t border-tea-sage/20 dark:border-slate-800 p-2.5 sm:p-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center space-x-2 sm:space-x-2.5 min-w-0 pr-2">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden relative bg-gray-100 dark:bg-slate-800 flex-shrink-0">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-xs text-tea-dark dark:text-white block truncate max-w-[130px] sm:max-w-[200px]">
              {product.name}
            </span>
            <span className="text-xs font-bold text-tea-forest dark:text-emerald-400">
              ₹{currentDiscountPrice} ({selectedWeight})
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="px-3 sm:px-4 py-2 sm:py-2.5 emerald-gradient-bg text-white font-bold text-xs rounded-xl shadow-xs disabled:opacity-50 min-h-[40px] flex items-center justify-center"
          >
            {isOutOfStock ? 'Sold Out' : added ? 'Added!' : 'Add to Cart'}
          </button>
          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className="px-3 sm:px-3.5 py-2 sm:py-2.5 gold-gradient-bg text-tea-dark font-bold text-xs rounded-xl shadow-xs disabled:opacity-50 min-h-[40px] flex items-center justify-center"
          >
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}
