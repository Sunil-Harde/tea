'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, ShoppingBag, Truck, User, Zap } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export const MobileNav: React.FC = () => {
  const pathname = usePathname();
  const { totalItemCount, setIsCartOpen, total } = useCart();
  const { user } = useAuth();

  // Hide on admin routes and product detail pages (where dedicated product sticky action bar is active)
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/product/')) {
    return null;
  }

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Categories', href: '/shop', icon: Compass },
    { label: 'Cart', action: () => setIsCartOpen(true), icon: ShoppingBag, badge: totalItemCount },
    { label: 'Track', href: '/track-order', icon: Truck },
    { label: 'Account', href: user ? '/account' : '/account', icon: User },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 select-none">
      {/* Sticky Quick 'Order Now' Pill for Mobile */}
      {totalItemCount > 0 ? (
        <div className="px-3 pb-1">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-tea-forest via-emerald-700 to-amber-600 text-white font-bold text-xs flex items-center justify-between shadow-luxury border border-emerald-400/30 animate-slide-up"
          >
            <div className="flex items-center space-x-2">
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
                {totalItemCount}
              </span>
              <span>View Cart & Checkout</span>
            </div>
            <div className="flex items-center space-x-1.5 text-amber-300 font-extrabold text-sm">
              <span>₹{total}</span>
              <span className="text-xs text-white">→</span>
            </div>
          </button>
        </div>
      ) : (
        pathname !== '/shop' && (
          <div className="px-3 pb-1">
            <Link
              href="/shop"
              className="w-full py-2 px-4 rounded-2xl bg-gradient-to-r from-tea-forest to-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md border border-emerald-500/20"
            >
              <Zap size={14} className="text-amber-400 fill-amber-400" />
              <span>Order Fresh Healthy Snacks Now</span>
              <span className="text-amber-300 ml-1">→</span>
            </Link>
          </div>
        )
      )}

      {/* 5-Item Bottom Bar */}
      <nav className="bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-lg border-t border-tea-sage/20 dark:border-slate-800 shadow-2xl py-2 px-2 transition-colors duration-300">
        <div className="flex items-center justify-around">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = item.href ? pathname === item.href : false;

            if (item.action) {
              return (
                <button
                  key={idx}
                  onClick={item.action}
                  className="flex flex-col items-center justify-center flex-1 py-1 relative text-tea-dark/70 dark:text-slate-400 hover:text-tea-forest dark:hover:text-emerald-400 transition"
                  aria-label={item.label}
                >
                  <div className="relative">
                    <Icon size={20} className="stroke-[1.8]" />
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2 bg-tea-amber text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-medium mt-1">{item.label}</span>
                </button>
              );
            }

            return (
              <Link
                key={idx}
                href={item.href!}
                className={`flex flex-col items-center justify-center flex-1 py-1 transition ${
                  isActive
                    ? 'text-tea-forest dark:text-emerald-400 font-bold'
                    : 'text-tea-dark/70 dark:text-slate-400 hover:text-tea-forest dark:hover:text-emerald-400'
                }`}
                aria-label={item.label}
              >
                <Icon size={20} className={isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
                <span className="text-[10px] mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
