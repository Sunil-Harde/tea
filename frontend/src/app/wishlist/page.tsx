'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useWishlist } from '@/context/WishlistContext';

export default function WishlistPage() {
  const { wishlist, clearWishlist } = useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-16 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="border-b border-tea-sage/20 dark:border-dark-border pb-5 sm:pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider block">
            Saved Favorites
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
            My Botanical Wishlist
          </h1>
          <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">
            Review your favored whole leaf teas and wholesome snacks ready for your next checkout.
          </p>
        </div>

        {wishlist.length > 0 && (
          <button
            onClick={clearWishlist}
            className="px-4 py-2 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-bold rounded-xl transition flex items-center space-x-1.5 self-start sm:self-auto"
          >
            <Trash2 size={14} />
            <span>Clear Wishlist</span>
          </button>
        )}
      </div>

      {/* Wishlist Items Grid */}
      {wishlist.length === 0 ? (
        <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-8 sm:p-12 text-center space-y-4 shadow-sm max-w-lg mx-auto">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center mx-auto">
            <Heart size={26} />
          </div>
          <h3 className="font-serif font-bold text-lg sm:text-xl text-tea-dark dark:text-dark-text">Your wishlist is empty</h3>
          <p className="text-xs text-gray-500 dark:text-dark-muted leading-relaxed">
            Discover our single-origin whole leaf teas, oil-free roasted snacks, and healthy breakfast items, and click the heart icon to save them here.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center space-x-2 px-6 py-3 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-sm hover:shadow-gold transition"
            >
              <span>Explore The Catalog</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
