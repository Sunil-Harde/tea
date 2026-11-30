'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    freeDeliveryThreshold,
    freeDeliveryRemaining,
    total,
  } = useCart();

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    const summary = items
      .map(
        (it, idx) =>
          `${idx + 1}. *${it.product.name}* (${it.selectedWeight}) x ${it.quantity} = ₹${it.discountPrice * it.quantity}`
      )
      .join('\n');

    const msg = `🍃 *ORDER VIA WHATSAPP - TIRANGA TEA & HEALTHY SNACKS* 🍃\n\n*Cart Items:*\n${summary}\n\n*Subtotal:* ₹${subtotal}\n*Delivery:* ₹${deliveryFee}\n*Total:* ₹${total}\n\nI want to place this order directly. Please confirm my order!`;
    const url = `https://wa.me/918390092632?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-24 h-24 rounded-full bg-tea-mint text-tea-forest flex items-center justify-center mx-auto shadow-sm">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-tea-dark">
          Your Healthy Cart is Empty
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          Looks like you have not added any Himalayan whole leaf green teas or crispy sprouted snacks to your basket yet.
        </p>
        <Link
          href="/shop"
          className="inline-block px-8 py-3.5 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-full hover:shadow-gold transition"
        >
          Explore Fresh Harvest
        </Link>
      </div>
    );
  }

  const progressPercent = Math.min(
    100,
    Math.round(((freeDeliveryThreshold - freeDeliveryRemaining) / freeDeliveryThreshold) * 100)
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 space-y-6 sm:space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider block">
          Review & Checkout
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
          Shopping Basket ({items.length} {items.length === 1 ? 'item' : 'items'})
        </h1>
      </div>

      {/* Free Shipping Alert Bar */}
      <div className="p-4 rounded-2xl bg-tea-mint/50 dark:bg-slate-800 border border-tea-sage/20 dark:border-slate-700 text-xs">
        {freeDeliveryRemaining > 0 ? (
          <div className="space-y-1.5">
            <div className="flex justify-between font-semibold text-tea-forest dark:text-emerald-400">
              <span className="flex items-center space-x-1">
                <Truck size={15} className="text-tea-gold" />
                <span>
                  Add <strong className="text-tea-dark dark:text-dark-text">₹{freeDeliveryRemaining}</strong> more to unlock <strong>FREE Express Delivery</strong>!
                </span>
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-tea-forest dark:bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-300 font-bold">
            <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400" />
            <span>You unlocked FREE Express Air Delivery! 🚀</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Cart Items Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-4 sm:p-6 shadow-sm space-y-4">
            <div className="hidden sm:grid grid-cols-12 text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider pb-3 border-b border-gray-100 dark:border-slate-800">
              <span className="col-span-6">Product</span>
              <span className="col-span-2 text-center">Price</span>
              <span className="col-span-2 text-center">Quantity</span>
              <span className="col-span-2 text-right">Subtotal</span>
            </div>

            {items.map((item) => (
              <div
                key={`${item.product._id}-${item.selectedWeight}`}
                className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center py-4 border-b border-gray-100 dark:border-slate-800 last:border-b-0"
              >
                {/* Product Info */}
                <div className="col-span-6 flex items-center space-x-3.5 w-full">
                  <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-tea-cream/60 dark:bg-slate-800 flex-shrink-0 border border-gray-100 dark:border-slate-700">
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
                  <div>
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="text-xs sm:text-sm font-bold text-tea-dark dark:text-dark-text hover:text-tea-forest dark:hover:text-emerald-400 transition"
                    >
                      {item.product.name}
                    </Link>
                    <span className="text-[10px] bg-tea-mint dark:bg-emerald-950/70 text-tea-forest dark:text-emerald-300 border border-tea-sage/20 dark:border-emerald-700/40 px-2 py-0.5 rounded font-semibold block w-max mt-1">
                      {item.selectedWeight}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.product._id, item.selectedWeight)}
                      className="text-[11px] text-red-500 hover:underline flex items-center space-x-1 mt-1.5"
                    >
                      <Trash2 size={12} />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                {/* Unit Price */}
                <div className="col-span-2 text-center text-xs font-bold text-tea-dark dark:text-dark-text hidden sm:block">
                  ₹{item.discountPrice}
                </div>

                {/* Quantity Stepper */}
                <div className="col-span-2 flex items-center justify-center">
                  <div className="flex items-center border border-gray-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 shadow-xs">
                    <button
                      onClick={() =>
                        updateQuantity(item.product._id, item.selectedWeight, item.quantity - 1)
                      }
                      className="px-2 py-1 text-gray-500 dark:text-slate-400 hover:text-tea-dark dark:hover:text-white font-bold text-xs"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="px-2.5 text-xs font-bold text-tea-dark dark:text-dark-text">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product._id, item.selectedWeight, item.quantity + 1)
                      }
                      className="px-2 py-1 text-gray-500 dark:text-slate-400 hover:text-tea-dark dark:hover:text-white font-bold text-xs"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="col-span-2 text-right text-xs sm:text-sm font-bold text-tea-forest dark:text-emerald-400">
                  ₹{item.discountPrice * item.quantity}
                </div>
              </div>
            ))}

            <div className="pt-2 flex justify-between items-center text-xs">
              <Link href="/shop" className="text-tea-forest dark:text-emerald-400 font-bold hover:underline">
                ← Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-gray-400 dark:text-slate-500 hover:text-red-500 transition"
              >
                Clear Entire Basket
              </button>
            </div>
          </div>
        </div>

        {/* Right: Order Summary Card */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 shadow-sm space-y-5">
            <h3 className="font-serif font-bold text-lg text-tea-dark dark:text-dark-text border-b border-gray-100 dark:border-slate-800 pb-3">
              Order Summary
            </h3>

            {/* Calculations Breakdown */}
            <div className="space-y-2 text-xs text-gray-600 dark:text-dark-muted">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-tea-dark dark:text-dark-text">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Express Air Delivery</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">FREE</span>
                  ) : (
                    `₹${deliveryFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-tea-dark dark:text-dark-text border-t border-gray-200 dark:border-slate-800 pt-3">
                <span>Total Amount</span>
                <span className="text-tea-forest dark:text-emerald-400 text-xl">₹{total}</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => router.push('/checkout')}
                className="w-full py-3.5 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition flex items-center justify-center space-x-2 shadow-sm min-h-[44px]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center space-x-2 min-h-[44px]"
              >
                <MessageCircle size={16} />
                <span>Instant Checkout on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Guarantees */}
          <div className="p-4 rounded-2xl bg-white dark:bg-dark-card border border-tea-sage/20 dark:border-dark-border text-xs text-gray-600 dark:text-dark-muted space-y-2">
            <div className="flex items-center space-x-2">
              <ShieldCheck size={16} className="text-tea-gold" />
              <span>100% Secure Checkout with 256-bit Encryption</span>
            </div>
            <div className="flex items-center space-x-2">
              <Truck size={16} className="text-tea-gold" />
              <span>Priority Dispatched within 24 Hours</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
