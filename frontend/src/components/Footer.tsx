'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldCheck,
  Leaf,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { PureVegBadge } from '@/components/PureVegBadge';

export const Footer: React.FC = () => {
  const pathname = usePathname();

  // Hide on admin routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  // EXACT 10 PRODUCTS ONLY
  const shopProducts = [
    { name: 'Tiranga Green Tea', slug: 'tiranga-green-tea' },
    { name: 'Green Tea', slug: 'green-tea' },
    { name: 'Honey Green Tea', slug: 'honey-green-tea' },
    { name: 'Lemon Green Tea', slug: 'lemon-green-tea' },
    { name: 'Black Coffee', slug: 'black-coffee' },
    { name: 'Sprouts Bhel', slug: 'sprouts-bhel' },
    { name: 'Peanuts with Jaggery Laddu', slug: 'peanuts-with-jaggery-laddu' },
    { name: 'Brown Bread Peanut Butter Banana Sandwich', slug: 'brown-bread-peanut-butter-banana-sandwich' },
    { name: 'Healthy Oats', slug: 'healthy-oats' },
    { name: 'Fresh Healthy Salad', slug: 'fresh-healthy-salad' },
  ];

  return (
    <footer className="bg-stone-50 dark:bg-tea-dark text-stone-700 dark:text-tea-cream/80 pt-10 sm:pt-16 pb-24 lg:pb-12 border-t border-stone-200 dark:border-tea-sage/20 transition-colors duration-300 relative">
      {/* Top Trust Pillars */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-12 border-b border-stone-200 dark:border-tea-sage/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-3.5">
            <div className="w-12 h-12 rounded-xl bg-tea-mint/60 dark:bg-tea-forest/40 border border-tea-sage/30 dark:border-tea-gold/30 flex items-center justify-center text-tea-forest dark:text-tea-gold">
              <Leaf size={22} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-tea-dark dark:text-white">100% Whole Leaf</h4>
              <p className="text-xs text-stone-500 dark:text-tea-cream/60 mt-0.5">Never broken dust or artificial aromas</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-3.5">
            <div className="w-12 h-12 rounded-xl bg-tea-mint/60 dark:bg-tea-forest/40 border border-tea-sage/30 dark:border-tea-gold/30 flex items-center justify-center text-tea-forest dark:text-tea-gold">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-tea-dark dark:text-white">100% Pure & Organic</h4>
              <p className="text-xs text-stone-500 dark:text-tea-cream/60 mt-0.5">Whole-leaf tea & fresh wholesome goodness</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-3.5">
            <div className="w-12 h-12 rounded-xl bg-tea-mint/60 dark:bg-tea-forest/40 border border-tea-sage/30 dark:border-tea-gold/30 flex items-center justify-center text-tea-forest dark:text-tea-gold">
              <Sparkles size={22} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-tea-dark dark:text-white">Oil-Free Roasted Snacks</h4>
              <p className="text-xs text-stone-500 dark:text-tea-cream/60 mt-0.5">High protein roasted sprouts bhel</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-3.5">
            <div className="w-12 h-12 rounded-xl bg-tea-mint/60 dark:bg-tea-forest/40 border border-tea-sage/30 dark:border-tea-gold/30 flex items-center justify-center text-tea-forest dark:text-tea-gold">
              <Clock size={22} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-tea-dark dark:text-white">Express Delivery</h4>
              <p className="text-xs text-stone-500 dark:text-tea-cream/60 mt-0.5">Ships within 24 hours across India</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info & Social Media */}
          <div className="space-y-4">
            <Logo size="md" />
            <div className="pt-1">
              <PureVegBadge size="md" variant="pill" />
            </div>
            <p className="text-xs leading-relaxed text-stone-600 dark:text-tea-cream/70">
              Born in high-altitude Himalayan mist, Tiranga Tea & Healthy Snacks crafts certified unfermented whole green tea leaves, sun-dried lemon & honey blends, and oil-free roasted sprouted snacks. Handcrafted near Rankala, Kolhapur.
            </p>

            {/* Social Media Icons */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] uppercase tracking-wider font-bold text-tea-gold block">
                Connect With Us
              </span>
              <div className="flex items-center space-x-3">
                {/* Facebook */}
                <a
                  href="https://facebook.com/tirangatea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-tea-forest flex items-center justify-center text-tea-cream hover:text-white transition"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/tirangatea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-tea-forest flex items-center justify-center text-tea-cream hover:text-white transition"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com/@tirangatea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-600 flex items-center justify-center text-tea-cream hover:text-white transition"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/918390092632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center text-tea-cream hover:text-white transition"
                  aria-label="WhatsApp (+91 8390092632)"
                  title="WhatsApp"
                >
                  <MessageCircle size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* Section 1: Company */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-tea-dark dark:text-white tracking-wider uppercase">Company</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-tea-gold transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-tea-gold transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-tea-gold transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-tea-gold transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-tea-gold transition">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 2: Shop (Only the 10 Products) */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-tea-dark dark:text-white tracking-wider uppercase">Shop</h4>
            <ul className="space-y-1.5 text-xs">
              {shopProducts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}`} className="hover:text-tea-gold transition line-clamp-1">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Customer */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-tea-dark dark:text-white tracking-wider uppercase">Customer</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/auth/login" className="hover:text-tea-gold transition">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="hover:text-tea-gold transition">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-tea-gold transition">
                  My Orders
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-tea-gold transition">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-tea-gold transition flex items-center space-x-1">
                  <span>Track Order</span>
                  <span className="text-[9px] bg-tea-gold/20 text-tea-gold px-1.5 py-0.2 rounded">LIVE</span>
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-tea-gold transition">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 4: Support & Address */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-tea-dark dark:text-white tracking-wider uppercase">Support & Store</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="https://wa.me/918390092632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition flex items-center space-x-1.5"
                >
                  <MessageCircle size={14} className="text-emerald-400" />
                  <span>WhatsApp: +91 8390092632</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+918390092632"
                  className="hover:text-tea-gold transition flex items-center space-x-1.5"
                >
                  <Phone size={14} className="text-tea-gold" />
                  <span>+91 8390092632</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+918788061690"
                  className="hover:text-tea-gold transition flex items-center space-x-1.5"
                >
                  <Phone size={14} className="text-tea-gold" />
                  <span>+91 8788061690</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:care@tirangatea.com"
                  className="hover:text-tea-gold transition flex items-center space-x-1.5"
                >
                  <Mail size={14} className="text-tea-gold" />
                  <span>care@tirangatea.com</span>
                </a>
              </li>
            </ul>

            <div className="pt-3 border-t border-tea-sage/20 space-y-1 text-xs">
              <span className="text-[10px] text-gray-400 uppercase font-bold block">Store Location:</span>
              <p className="text-tea-cream/80 leading-relaxed">
                Near Rankala, Kolhapur,<br />
                Maharashtra, India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Payment Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-tea-sage/20 text-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-tea-cream/60">
            <span>© {new Date().getFullYear()} Tiranga Tea & Healthy Snacks. All rights reserved.</span>
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms & Conditions</Link>
            <Link href="/shipping-policy" className="hover:underline">Shipping Policy</Link>
            <Link href="/refund-policy" className="hover:underline">Refund Policy</Link>
          </div>

          {/* Payment Badges */}
          <div className="flex items-center space-x-2 text-[11px] text-tea-goldLight">
            <span className="text-tea-cream/60">100% Safe Payments:</span>
            <span className="bg-white/10 px-2 py-0.5 rounded border border-tea-gold/20">Razorpay</span>
            <span className="bg-white/10 px-2 py-0.5 rounded border border-tea-gold/20">UPI / GPay</span>
            <span className="bg-white/10 px-2 py-0.5 rounded border border-tea-gold/20">PhonePe</span>
            <span className="bg-white/10 px-2 py-0.5 rounded border border-tea-gold/20">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
