'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Truck,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const CartDrawer: React.FC = () => {
  const router = useRouter();
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    freeDeliveryThreshold,
    freeDeliveryRemaining,
    total,
  } = useCart();

  if (!isCartOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const handleWhatsAppDirectOrder = () => {
    if (items.length === 0) return;
    const itemsSummary = items
      .map(
        (it, idx) =>
          `${idx + 1}. *${it.product.name}* (${it.selectedWeight}) x ${it.quantity} = ₹${it.discountPrice * it.quantity}`
      )
      .join('\n');

    const msg = `🍃 *ORDER VIA WHATSAPP - TIRANGA TEA & HEALTHY SNACKS* 🍃\n\n*Cart Items:*\n${itemsSummary}\n\n*Subtotal:* ₹${subtotal}\n*Delivery:* ₹${deliveryFee}\n*Total:* ₹${total}\n\nI want to place this order directly. Please assist with delivery details!`;
    const url = `https://wa.me/918390092632?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const progressPercent = Math.min(100, Math.round(((freeDeliveryThreshold - freeDeliveryRemaining) / freeDeliveryThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white dark:bg-dark-card h-full shadow-2xl flex flex-col z-10 animate-slide-up sm:animate-fade-in border-l border-tea-sage/20 dark:border-dark-border">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-tea-sage/20 dark:border-dark-border flex items-center justify-between bg-tea-cream/60 dark:bg-slate-800/80">
          <div className="flex items-center space-x-2.5">
            <ShoppingBag className="text-tea-forest dark:text-emerald-400" size={22} />
            <h3 className="text-lg font-serif font-bold text-tea-dark dark:text-dark-text">Your Healthy Cart</h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-tea-mint dark:bg-emerald-950 text-tea-forest dark:text-emerald-300">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="px-5 py-3 bg-tea-mint/40 dark:bg-emerald-950/40 border-b border-tea-sage/10 dark:border-dark-border text-xs">
          {freeDeliveryRemaining > 0 ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-tea-forest dark:text-emerald-400 font-medium">
                <span className="flex items-center space-x-1">
                  <Truck size={14} className="text-tea-gold" />
                  <span>Add <strong className="text-tea-dark dark:text-dark-text">₹{freeDeliveryRemaining}</strong> more for <strong>FREE Delivery</strong></span>
                </span>
                <span>{progressPercent}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-tea-forest dark:bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-1.5 text-emerald-800 dark:text-emerald-300 font-semibold">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
              <span>Congratulations! You unlocked FREE Express Delivery! 🚀</span>
            </div>
          )}
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-500 dark:text-dark-muted">
              <div className="w-20 h-20 rounded-full bg-tea-mint dark:bg-emerald-950/60 flex items-center justify-center text-tea-sage dark:text-emerald-400">
                <ShoppingBag size={36} />
              </div>
              <div>
                <h4 className="text-base font-bold text-tea-dark dark:text-dark-text">Your basket is empty</h4>
                <p className="text-xs text-gray-500 dark:text-dark-muted mt-1 max-w-xs">
                  Discover our pure whole-leaf Himalayan green teas and high-protein roasted sprouts bhel.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  router.push('/shop');
                }}
                className="px-6 py-3 bg-tea-forest text-white text-xs font-bold rounded-full hover:bg-tea-deep transition min-h-[44px]"
              >
                Explore Bestsellers
              </button>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.product._id}-${item.selectedWeight}`}
                className="flex items-center space-x-3.5 p-3 rounded-xl border border-gray-100 dark:border-dark-border bg-tea-cream/20 dark:bg-slate-800/40 hover:border-tea-sage/30 dark:hover:border-slate-600 transition"
              >
                {/* Thumbnail */}
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-slate-700">
                  <Image
                    src={
                      item.product.image ||
                      item.product.images?.[0] ||
                      `/images/products/${item.product.slug}/main.webp`
                    }
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text truncate">
                    {item.product.name}
                  </h4>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="text-[10px] bg-tea-mint dark:bg-emerald-950 text-tea-forest dark:text-emerald-300 font-semibold px-2 py-0.5 rounded">
                      {item.selectedWeight}
                    </span>
                    <span className="text-xs font-bold text-tea-forest dark:text-emerald-400">
                      ₹{item.discountPrice}
                    </span>
                    {item.price > item.discountPrice && (
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 line-through">
                        ₹{item.price}
                      </span>
                    )}
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-200 dark:border-dark-border rounded-md bg-white dark:bg-slate-800">
                      <button
                        onClick={() =>
                          updateQuantity(item.product._id, item.selectedWeight, item.quantity - 1)
                        }
                        className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 transition min-w-[28px] min-h-[28px] flex items-center justify-center"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-tea-dark dark:text-dark-text">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product._id, item.selectedWeight, item.quantity + 1)
                        }
                        className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 transition min-w-[28px] min-h-[28px] flex items-center justify-center"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product._id, item.selectedWeight)}
                      className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 p-2 transition min-w-[36px] min-h-[36px] flex items-center justify-center"
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary (if items exist) */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-tea-sage/20 dark:border-dark-border bg-white dark:bg-dark-card space-y-3.5">
            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-gray-600 dark:text-dark-muted">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-tea-dark dark:text-dark-text">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Express Delivery</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">FREE</span>
                  ) : (
                    `₹${deliveryFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-tea-dark dark:text-dark-text border-t border-gray-100 dark:border-dark-border pt-2">
                <span>Grand Total</span>
                <span className="text-tea-forest dark:text-emerald-400 text-base">₹{total}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition flex items-center justify-center space-x-2 min-h-[44px]"
              >
                <span>Proceed to Checkout (₹{total})</span>
                <ArrowRight size={15} />
              </button>

              <button
                onClick={handleWhatsAppDirectOrder}
                className="w-full py-3 bg-emerald-600 dark:bg-emerald-700 text-white font-semibold text-xs rounded-xl hover:bg-emerald-700 dark:hover:bg-emerald-600 transition flex items-center justify-center space-x-2 min-h-[44px]"
              >
                <span>⚡ Quick Order via WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
