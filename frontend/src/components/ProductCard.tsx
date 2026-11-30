'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, ShoppingBag, Eye, Check, Sparkles, Zap, X } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { PureVegBadge } from '@/components/PureVegBadge';
import { Badge } from '@/components/Badge';
import { getHealthBenefits } from '@/data/healthBenefits';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedWeight, setSelectedWeight] = useState<string>(
    product.defaultWeight || product.weightOptions?.[0]?.weight || '100 ml'
  );

  const activeOption =
    product.weightOptions?.find((w) => w.weight === selectedWeight) ||
    product.weightOptions?.[0];

  const currentPrice = activeOption ? activeOption.price : product.price;
  const currentDiscountPrice = activeOption ? activeOption.discountPrice : product.discountPrice;

  const discountPercentage = Math.round(
    ((currentPrice - currentDiscountPrice) / currentPrice) * 100
  );

  const [addedAnimation, setAddedAnimation] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const isFavorited = isInWishlist(product._id);

  const healthData = getHealthBenefits(product.slug || product.name);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedWeight, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedWeight, 1);
    router.push('/checkout');
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="group relative bg-white dark:bg-dark-card rounded-[18px] border border-tea-sage/20 dark:border-dark-border hover:border-tea-gold/60 dark:hover:border-amber-500/50 shadow-sm dark:shadow-card-dark hover:shadow-luxury dark:hover:shadow-luxury-dark transition-all duration-300 flex flex-col h-full justify-between overflow-hidden"
      >
        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 flex flex-col space-y-1 sm:space-y-1.5 items-start">
          {product.isBestSeller && (
            <Badge type="bestseller" size="sm" />
          )}
          {discountPercentage > 0 && (
            <span className="bg-[#FEF3C7] dark:bg-[#1E293B] text-[#92400E] dark:text-[#FFFFFF] border-[1.5px] border-[#F59E0B] text-[9px] sm:text-[10px] font-bold px-2 sm:px-2.5 py-0.5 rounded-[12px] uppercase tracking-wider shadow-xs dark:shadow-[0_0_12px_rgba(245,158,11,0.35)] backdrop-blur-md">
              {discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          aria-label="Wishlist toggle"
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 p-2 sm:p-2.5 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm shadow-xs text-gray-400 hover:text-red-500 hover:scale-110 transition duration-200"
        >
          <Heart
            size={15}
            className={isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-500 dark:text-slate-400'}
          />
        </button>

        {/* Product Image Area with Zoom effect */}
        <Link
          href={`/product/${product.slug}`}
          className="block relative aspect-square w-full overflow-hidden bg-tea-cream/60 dark:bg-slate-900/60"
        >
          <Image
            src={
              product.image ||
              product.images?.[0] ||
              `/images/products/${product.slug}/main.webp`
            }
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-center group-hover:scale-108 transition-transform duration-500"
            loading="lazy"
          />

          {/* Quick View Button on Hover */}
          <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
              onClick={handleQuickView}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/95 dark:bg-slate-800/95 text-tea-dark dark:text-white text-[11px] sm:text-xs font-bold shadow-lg flex items-center space-x-1.5 hover:bg-tea-mint dark:hover:bg-slate-700 transition scale-90 group-hover:scale-100"
            >
              <Eye size={13} className="text-tea-forest dark:text-emerald-400" />
              <span>Quick View</span>
            </button>
          </div>
        </Link>

        {/* Content */}
        <div className="p-2.5 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between">
          <div>
            {/* Category & Pure Veg Badge */}
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] mb-1">
              <span className="uppercase tracking-wider font-bold text-tea-forest dark:text-emerald-400 truncate pr-1">
                {typeof product.category === 'object' ? product.category.name : 'Healthy Harvest'}
              </span>
              <PureVegBadge size="sm" variant="minimal" showText={false} />
            </div>

            {/* Title */}
            <Link href={`/product/${product.slug}`}>
              <h3 className="font-serif font-bold text-xs sm:text-sm md:text-base text-tea-dark dark:text-dark-text group-hover:text-tea-forest dark:group-hover:text-emerald-400 transition-colors line-clamp-1 leading-snug">
                {product.name}
              </h3>
            </Link>

            {/* Rating & Stock Status */}
            <div className="flex items-center justify-between mt-1 text-[11px] sm:text-xs">
              <div className="flex items-center space-x-1 text-tea-gold">
                <Star size={12} className="fill-tea-gold" />
                <span className="font-bold text-tea-dark dark:text-dark-text">{product.rating.toFixed(1)}</span>
                <span className="text-gray-400 dark:text-dark-muted text-[10px] sm:text-[11px]">({product.numReviews})</span>
              </div>

              {product.stock <= 0 ? (
                <span className="text-[9px] sm:text-[10px] text-red-700 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-950/40 px-1.5 py-0.5 rounded-full">
                  Sold Out
                </span>
              ) : product.stock <= 10 ? (
                <span className="text-[9px] sm:text-[10px] text-amber-800 dark:text-amber-400 font-bold bg-amber-50 dark:bg-amber-950/40 px-1.5 py-0.5 rounded-full">
                  {product.stock} Left
                </span>
              ) : (
                <span className="text-[9px] sm:text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded-full flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>In Stock</span>
                </span>
              )}
            </div>

            {/* Short description */}
            <p className="text-[11px] sm:text-xs text-gray-500 dark:text-dark-muted mt-1 line-clamp-1 sm:line-clamp-2 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Weight variant pills */}
            {product.weightOptions && product.weightOptions.length > 1 && (
              <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-2 sm:mt-3">
                {product.weightOptions.map((opt) => (
                  <button
                    key={opt.weight}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedWeight(opt.weight);
                    }}
                    className={`text-[9px] sm:text-[10px] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg font-medium transition ${
                      selectedWeight === opt.weight
                        ? 'bg-tea-forest dark:bg-emerald-600 text-white shadow-xs font-bold'
                        : 'bg-tea-cream dark:bg-slate-800 text-tea-dark/80 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-tea-sage/20 dark:border-slate-700'
                    }`}
                  >
                    {opt.weight}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pricing & Balanced Action Buttons */}
          <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-gray-100 dark:border-slate-800 space-y-2">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="flex items-baseline space-x-1.5 sm:space-x-2">
                  <span className="text-sm sm:text-base md:text-lg font-bold text-tea-forest dark:text-emerald-400">
                    ₹{currentDiscountPrice}
                  </span>
                  {currentPrice > currentDiscountPrice && (
                    <span className="text-[11px] sm:text-xs text-gray-400 line-through">
                      ₹{currentPrice}
                    </span>
                  )}
                </div>
                <span className="text-[9.5px] sm:text-[10px] text-gray-400 dark:text-dark-muted block">
                  Pack: {selectedWeight}
                </span>
              </div>
              <PureVegBadge size="sm" variant="pill" showText={false} />
            </div>

            {/* Dual CTAs with balanced sizes */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`min-h-[38px] sm:min-h-[44px] py-1.5 sm:py-2 px-1.5 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold transition flex items-center justify-center space-x-1 disabled:opacity-50 select-none ${
                  addedAnimation
                    ? 'bg-emerald-600 text-white'
                    : 'bg-tea-dark dark:bg-slate-800 hover:bg-tea-forest dark:hover:bg-slate-700 text-white border border-tea-sage/20 dark:border-slate-700 shadow-xs active:scale-95'
                }`}
              >
                {product.stock <= 0 ? (
                  <span>Sold Out</span>
                ) : addedAnimation ? (
                  <>
                    <Check size={13} className="stroke-[3]" />
                    <span>Added!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={13} className="text-tea-gold" />
                    <span>
                      <span className="sm:hidden">Add</span>
                      <span className="hidden sm:inline">Add to Cart</span>
                    </span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="min-h-[38px] sm:min-h-[44px] py-1.5 sm:py-2 px-1.5 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold bg-gradient-to-r from-tea-forest via-emerald-700 to-emerald-600 hover:from-amber-600 hover:via-amber-500 hover:to-amber-600 text-white flex items-center justify-center space-x-1 shadow-xs hover:shadow-gold dark:hover:shadow-glow-green transition-all duration-200 active:scale-95 disabled:opacity-50 select-none"
              >
                <Zap size={13} className="text-tea-gold fill-tea-gold" />
                <span>
                  <span className="sm:hidden">Buy</span>
                  <span className="hidden sm:inline">Buy Now</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setQuickViewOpen(false)}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white dark:bg-dark-card rounded-3xl max-w-lg w-full p-6 shadow-2xl z-10 space-y-4 max-h-[90vh] overflow-y-auto border border-tea-sage/20 dark:border-dark-border"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2">
                    <PureVegBadge size="sm" variant="pill" />
                    <span className="text-[10px] font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider">
                      Quick Look
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-tea-dark dark:text-dark-text mt-1">{product.name}</h3>
                </div>
                <button
                  onClick={() => setQuickViewOpen(false)}
                  className="p-1 text-gray-400 hover:text-gray-700 dark:hover:text-slate-200"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-tea-cream/60 dark:bg-slate-900/60">
                <Image
                  src={
                    product.image ||
                    product.images?.[0] ||
                    `/images/products/${product.slug}/main.webp`
                  }
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="text-xs text-gray-600 dark:text-dark-muted leading-relaxed">{product.description}</p>

              {/* Health Benefits Snippet */}
              <div className="p-3.5 bg-tea-cream/60 dark:bg-slate-900/50 rounded-2xl space-y-1.5 text-xs border border-tea-sage/15 dark:border-slate-800">
                <span className="font-bold text-tea-dark dark:text-dark-text flex items-center space-x-1.5">
                  <Sparkles size={14} className="text-tea-gold" />
                  <span>Key Health Benefits:</span>
                </span>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {healthData.benefits.slice(0, 4).map((b, i) => (
                    <div key={i} className="flex items-center space-x-1.5 text-[11px] text-gray-700 dark:text-slate-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      <span className="truncate">{b.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xl font-bold text-tea-forest dark:text-emerald-400">₹{currentDiscountPrice}</span>
                <div className="flex space-x-2">
                  <button
                    onClick={(e) => {
                      handleAddToCart(e);
                      setQuickViewOpen(false);
                    }}
                    className="min-h-[44px] px-4 py-2 bg-tea-dark dark:bg-slate-800 hover:bg-tea-forest text-white text-xs font-bold rounded-xl transition"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={(e) => {
                      handleBuyNow(e);
                      setQuickViewOpen(false);
                    }}
                    className="min-h-[44px] px-4 py-2 bg-gradient-to-r from-tea-forest to-emerald-600 text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-gold transition"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
