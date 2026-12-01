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
                className={`flex flex-col items-center justify-center flex-1 py-1 transition ${isActive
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
