'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag, 
  Heart,
  User,
  Search,
  Menu,
  X,
  Phone,
  MapPin,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  ArrowRight,
  Instagram,
  Facebook,
  MessageCircle,
  Leaf,
  Truck,
  Sun,
  Moon,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';

// EXACT 10 APPROVED PRODUCTS
const approvedCatalog = [
  {
    name: 'Gulachi Green Tea',
    slug: 'gulachi-green-tea',
    category: 'Tea',
    image: '/images/products/gulachi-green-tea/thumbnail.webp',
    price: '₹199',
  },
  {
    name: 'Green Tea',
    slug: 'green-tea',
    category: 'Tea',
    image: '/images/products/green-tea/thumbnail.webp',
    price: '₹149',
  },
  {
    name: 'Honey Green Tea',
    slug: 'honey-green-tea',
    category: 'Tea',
    image: '/images/products/honey-green-tea/thumbnail.webp',
    price: '₹249',
  },
  {
    name: 'Lemon Green Tea',
    slug: 'lemon-green-tea',
    category: 'Tea',
    image: '/images/products/lemon-green-tea/thumbnail.webp',
    price: '₹199',
  },
  {
    name: 'Black Coffee',
    slug: 'black-coffee',
    category: 'Fitness Food',
    image: '/images/products/black-coffee/thumbnail.webp',
    price: '₹149',
  },
  {
    name: 'Sprouts Bhel',
    slug: 'sprouts-bhel',
    category: 'Healthy Snacks',
    image: '/images/products/sprouts-bhel/thumbnail.webp',
    price: '₹99',
  },
  {
    name: 'Peanuts with Jaggery Laddu',
    slug: 'peanuts-with-jaggery-laddu',
    category: 'Healthy Snacks',
    image: '/images/products/peanuts-with-jaggery-laddu/thumbnail.webp',
    price: '₹149',
  },
  {
    name: 'Brown Bread Peanut Butter Banana Sandwich',
    slug: 'brown-bread-peanut-butter-banana-sandwich',
    category: 'Healthy Breakfast',
    image: '/images/products/brown-bread-peanut-butter-banana-sandwich/thumbnail.webp',
    price: '₹169',
  },
  {
    name: 'Healthy Oats',
    slug: 'healthy-oats',
    category: 'Healthy Breakfast',
    image: '/images/products/healthy-oats/thumbnail.webp',
    price: '₹149',
  },
  {
    name: 'Fresh Healthy Salad',
    slug: 'fresh-healthy-salad',
    category: 'Fitness Food',
    image: '/images/products/fresh-healthy-salad/thumbnail.webp',
    price: '₹129',
  },
];

export const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { totalItemCount, setIsCartOpen } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const { wishlistIds } = useWishlist();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [userDropdown, setUserDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync theme strictly with actual <html class="dark"> so Navbar never mismatches page mode
  useEffect(() => {
    const syncThemeFromDom = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
    }

    syncThemeFromDom();
    setMounted(true);

    const observer = new MutationObserver(syncThemeFromDom);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
  };

  // Hide storefront navbar inside /admin workspace
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const isHome = pathname === '/';
  // Transparent on Home page before scrolling (solid on scroll, search, or mobile drawer)
  const isTransparent = isHome && !isScrolled && !mobileMenuOpen && !searchOpen;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchKeyword.trim()) {
      router.push(`/shop?keyword=${encodeURIComponent(searchKeyword.trim())}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Track Order', href: '/track-order' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <>
      {/* 1. Top Announcement Bar — scrolls away normally with the page */}
      <div className="relative z-40 w-full bg-coffee-dark dark:bg-[#0F172A] dark:border-b dark:border-dark-border text-cream/90 text-[11px] sm:text-xs py-2 px-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2 truncate">
            <Leaf size={13} className="text-honey flex-shrink-0" />
            <span className="truncate font-medium">
              100% Natural Ingredients &nbsp;|&nbsp; Quality Tea &amp; Healthy Snacks
            </span>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0">
            <a
              href="tel:+918390092632"
              className="hidden sm:inline-flex items-center space-x-1 hover:text-honey transition"
            >
              <Phone size={12} className="text-honey" />
              <span>+91 8390092632, 8788061690</span>
            </a>

            <span className="hidden lg:inline-flex items-center space-x-1 text-cream/75">
              <MapPin size={12} className="text-honey" />
              <span>Near Rankala, Kolhapur</span>
            </span>

            <div className="flex items-center space-x-2.5 pl-2 border-l border-white/15">
              <a
                href="https://wa.me/918390092632"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-honey transition"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={13} className="text-honey" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-honey transition"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={13} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-honey transition"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Navbar — transparent over Home hero, solid white (light) / dark-card (dark) on scroll */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isHome ? '-mb-16 sm:-mb-20' : ''
        } ${
          isTransparent
            ? 'bg-transparent border-b-0 shadow-none'
            : 'bg-white/95 dark:bg-dark-card backdrop-blur-md border-b border-cream-beige dark:border-dark-border shadow-sm dark:shadow-card-dark'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            {/* Mobile Hamburger + Logo */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2 rounded-xl transition ${
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-coffee dark:text-white hover:bg-cream dark:hover:bg-slate-800'
                }`}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

              <Logo size="md" variant={isTransparent || isDark ? 'dark' : 'light'} />
            </div>

            {/* Desktop Navigation Links */}
            <nav
              className={`hidden lg:flex items-center space-x-6 xl:space-x-7 text-[13px] font-medium transition-colors duration-300 ${
                isTransparent ? 'text-[#FFF8EC]' : 'text-charcoal dark:text-dark-text'
              }`}
            >
              <Link
                href="/"
                className={`py-2 transition ${
                  pathname === '/'
                    ? isTransparent
                      ? 'text-[#E5B85C] font-bold border-b-2 border-[#E5B85C]'
                      : 'text-coffee dark:text-[#E5B85C] font-bold border-b-2 border-honey dark:border-[#E5B85C]'
                    : isTransparent
                    ? 'hover:text-[#E5B85C]'
                    : 'hover:text-coffee dark:hover:text-[#E5B85C]'
                }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                className={`py-2 transition ${
                  pathname === '/about'
                    ? isTransparent
                      ? 'text-[#E5B85C] font-bold border-b-2 border-[#E5B85C]'
                      : 'text-coffee dark:text-[#E5B85C] font-bold border-b-2 border-honey dark:border-[#E5B85C]'
                    : isTransparent
                    ? 'hover:text-[#E5B85C]'
                    : 'hover:text-coffee dark:hover:text-[#E5B85C]'
                }`}
              >
                About Us
              </Link>

              {/* Shop Dropdown (Approved 10 Products Only) */}
              <div
                className="relative py-2"
                onMouseEnter={() => setShopDropdownOpen(true)}
                onMouseLeave={() => setShopDropdownOpen(false)}
              >
                <Link
                  href="/shop"
                  className={`flex items-center space-x-1 transition ${
                    pathname?.startsWith('/shop') || pathname?.startsWith('/product')
                      ? isTransparent
                        ? 'text-[#E5B85C] font-bold'
                        : 'text-coffee dark:text-[#E5B85C] font-bold'
                      : isTransparent
                      ? 'hover:text-[#E5B85C]'
                      : 'hover:text-coffee dark:hover:text-[#E5B85C]'
                  }`}
                >
                  <span>Shop</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      shopDropdownOpen ? 'rotate-180 text-[#E5B85C]' : ''
                    }`}
                  />
                </Link>

                {shopDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[540px] bg-white dark:bg-dark-card rounded-2xl shadow-luxury dark:shadow-card-dark border border-cream-beige dark:border-dark-border p-5 z-50 animate-slide-up text-charcoal dark:text-dark-text">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-cream-beige dark:border-dark-border">
                      <span className="text-xs font-bold text-black dark:text-dark-text uppercase tracking-wider">
                        Our Curated Collection (10 Items)
                      </span>
                      <Link
                        href="/shop"
                        onClick={() => setShopDropdownOpen(false)}
                        className="text-xs font-bold text-honey-dark dark:text-[#E5B85C] hover:text-coffee dark:hover:text-[#F5CF7A] flex items-center space-x-1"
                      >
                        <span>View All Products</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
                      {approvedCatalog.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/product/${p.slug}`}
                          onClick={() => setShopDropdownOpen(false)}
                          className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-cream dark:hover:bg-slate-800 transition group border border-transparent hover:border-cream-beige dark:hover:border-dark-border"
                        >
                          <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-cream dark:bg-slate-800 flex-shrink-0">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              className="object-cover group-hover:scale-105 transition"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-black dark:text-dark-text truncate group-hover:text-coffee dark:group-hover:text-[#E5B85C]">
                              {p.name}
                            </h4>
                            <div className="flex items-center justify-between mt-0.5">
                              <span className="text-[10px] text-gray-600 dark:text-dark-muted">
                                {p.category}
                              </span>
                              <span className="text-xs font-bold text-gray-900 dark:text-[#E5B85C]">
                                {p.price}
                              </span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {navLinks.slice(2).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2 transition ${
                    pathname === item.href
                      ? isTransparent
                        ? 'text-[#E5B85C] font-bold border-b-2 border-[#E5B85C]'
                        : 'text-coffee dark:text-[#E5B85C] font-bold border-b-2 border-honey dark:border-[#E5B85C]'
                      : isTransparent
                      ? 'hover:text-[#E5B85C]'
                      : 'hover:text-coffee dark:hover:text-[#E5B85C]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* My Account Dropdown */}
              <div className="relative py-2">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className={`flex items-center space-x-1 transition ${
                    isTransparent
                      ? 'hover:text-[#E5B85C]'
                      : 'hover:text-coffee dark:hover:text-[#E5B85C]'
                  }`}
                >
                  <span>My Account</span>
                  <ChevronDown
                    size={14}
                    className={
                      isTransparent
                        ? 'text-white/80'
                        : 'text-charcoal-muted dark:text-dark-muted'
                    }
                  />
                </button>

                {userDropdown && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-dark-card rounded-2xl shadow-luxury dark:shadow-card-dark border border-cream-beige dark:border-dark-border py-2 z-50 text-xs text-charcoal dark:text-dark-text animate-slide-up"
                    onMouseLeave={() => setUserDropdown(false)}
                    onClick={() => setUserDropdown(false)}
                  >
                    {user ? (
                      <>
                        <div className="px-4 py-2.5 border-b border-cream-beige dark:border-dark-border bg-cream/60 dark:bg-slate-800/60">
                          <p className="font-bold text-coffee dark:text-[#E5B85C]">{user.name}</p>
                          <p className="text-charcoal-muted dark:text-dark-muted truncate text-[11px]">
                            {user.phone || user.email}
                          </p>
                        </div>
                        {isAdmin && (
                          <Link
                            href="/admin"
                            className="flex items-center space-x-2 px-4 py-2.5 text-coffee dark:text-[#E5B85C] font-bold hover:bg-cream dark:hover:bg-slate-800 transition"
                          >
                            <LayoutDashboard size={14} className="text-honey-dark dark:text-[#E5B85C]" />
                            <span>Admin Dashboard</span>
                          </Link>
                        )}
                        <Link
                          href="/account"
                          className="flex items-center space-x-2 px-4 py-2 text-charcoal dark:text-dark-text hover:bg-cream dark:hover:bg-slate-800 transition"
                        >
                          <User size={14} />
                          <span>My Orders &amp; Khata</span>
                        </Link>
                        <Link
                          href="/track-order"
                          className="flex items-center space-x-2 px-4 py-2 text-charcoal dark:text-dark-text hover:bg-cream dark:hover:bg-slate-800 transition"
                        >
                          <Truck size={14} />
                          <span>Track Order</span>
                        </Link>
                        <div className="border-t border-cream-beige dark:border-dark-border mt-1 pt-1">
                          <button
                            onClick={logout}
                            className="w-full flex items-center space-x-2 px-4 py-2 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-left transition"
                          >
                            <LogOut size={14} />
                            <span>Logout</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="p-3.5 space-y-2.5">
                        <p className="text-charcoal-muted dark:text-dark-muted text-[11px]">
                          Sign in to view your orders, wishlist, and Khata ledger.
                        </p>
                        <Link
                          href="/auth/login"
                          className="block text-center py-2.5 btn-coffee dark:bg-gradient-to-b dark:from-[#ECC266] dark:to-[#D9A441] dark:text-[#0F172A] rounded-xl font-semibold text-xs"
                        >
                          Login / Register
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </nav>

            {/* Right Action Icons: Theme Toggle, Search, Wishlist, Cart */}
            <div className="flex items-center space-x-1.5 sm:space-x-2.5">
              {/* Dark Mode Toggle */}
              <button
                type="button"
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition ${
                  isTransparent
                    ? 'text-[#E5B85C] hover:bg-white/10'
                    : 'text-coffee dark:text-[#E5B85C] hover:bg-cream dark:hover:bg-slate-800'
                }`}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Light Mode' : 'Dark Mode'}
              >
                {mounted ? (
                  isDark ? <Sun size={19} /> : <Moon size={19} />
                ) : (
                  <Moon size={19} className="opacity-0" />
                )}
              </button>

              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`p-2 rounded-full transition ${
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-coffee dark:text-white hover:bg-cream dark:hover:bg-slate-800'
                }`}
                aria-label="Search"
                title="Search"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className={`hidden sm:inline-flex p-2 rounded-full transition relative ${
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-coffee dark:text-white hover:bg-cream dark:hover:bg-slate-800'
                }`}
                aria-label="Wishlist"
                title="Wishlist"
              >
                <Heart size={20} />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-honey text-coffee-dark text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              {/* Cart Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-full border transition relative ${
                  isTransparent
                    ? 'bg-white/15 hover:bg-white/25 border-white/25 text-white backdrop-blur-sm'
                    : 'bg-cream hover:bg-cream-beige border-cream-beige text-coffee dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-dark-border dark:text-dark-text'
                }`}
                aria-label="Shopping Cart"
                title="Cart"
              >
                <div className="relative">
                  <ShoppingBag
                    size={19}
                    className={
                      isTransparent ? 'text-white' : 'text-coffee dark:text-white'
                    }
                  />
                  <span className="absolute -top-2 -right-2 bg-honey text-coffee-dark text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItemCount}
                  </span>
                </div>
                <span className="hidden md:inline text-xs font-semibold ml-1">Cart</span>
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSearch}
                className="pb-4 pt-2 border-t border-cream-beige dark:border-dark-border flex items-center gap-2 overflow-hidden"
              >
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-muted dark:text-dark-muted"
                  />
                  <input
                    type="text"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    placeholder="Search Gulachi Green Tea, Honey Green Tea, Sprouts Bhel, Oats..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-cream dark:bg-slate-800 border border-cream-beige dark:border-dark-border text-xs sm:text-sm text-charcoal dark:text-dark-text placeholder:text-charcoal-muted dark:placeholder:text-dark-muted focus:outline-none focus:ring-2 focus:ring-honey"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 btn-coffee dark:bg-gradient-to-b dark:from-[#ECC266] dark:to-[#D9A441] dark:text-[#0F172A] text-xs font-semibold rounded-full"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="px-3 py-2 text-xs text-charcoal-muted dark:text-dark-muted hover:text-coffee dark:hover:text-white"
                >
                  Close
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Animated Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="lg:hidden bg-white dark:bg-dark-card border-b border-cream-beige dark:border-dark-border px-5 py-5 space-y-4 shadow-luxury dark:shadow-card-dark max-h-[82vh] overflow-y-auto"
            >
              <nav className="flex flex-col space-y-2.5 text-sm font-medium text-charcoal dark:text-dark-text">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream dark:hover:bg-slate-800 text-coffee dark:text-[#E5B85C] font-semibold"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream dark:hover:bg-slate-800"
                >
                  About Us
                </Link>

                <div className="py-2 px-3 rounded-xl bg-cream/60 dark:bg-slate-800/60 border border-cream-beige dark:border-dark-border space-y-2">
                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-bold text-coffee dark:text-[#E5B85C] flex items-center justify-between text-xs uppercase tracking-wider"
                  >
                    <span>Shop All 10 Products</span>
                    <ArrowRight size={14} className="text-honey-dark dark:text-[#E5B85C]" />
                  </Link>
                  <div className="grid grid-cols-1 gap-1.5 text-xs">
                    {approvedCatalog.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/product/${p.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-1 flex items-center justify-between text-charcoal dark:text-dark-text hover:text-coffee dark:hover:text-[#E5B85C]"
                      >
                        <span className="truncate pr-2">{p.name}</span>
                        <span className="font-bold text-coffee dark:text-[#E5B85C]">{p.price}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/track-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream dark:hover:bg-slate-800 flex items-center space-x-2"
                >
                  <Truck size={16} className="text-honey-dark dark:text-[#E5B85C]" />
                  <span>Track Order</span>
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream dark:hover:bg-slate-800"
                >
                  Contact Us
                </Link>

                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream dark:hover:bg-slate-800 flex items-center justify-between"
                >
                  <span>Wishlist</span>
                  <span className="text-xs font-bold text-coffee dark:text-[#E5B85C]">
                    {wishlistIds.length}
                  </span>
                </Link>

                <Link
                  href={user ? '/account' : '/auth/login'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream dark:hover:bg-slate-800"
                >
                  My Account
                </Link>

                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-3 bg-coffee dark:bg-[#E5B85C] text-honey-light dark:text-[#0F172A] rounded-xl font-bold flex items-center space-x-2"
                  >
                    <LayoutDashboard size={16} />
                    <span>Admin Dashboard</span>
                  </Link>
                )}
              </nav>

              <div className="pt-3 border-t border-cream-beige dark:border-dark-border">
                {user ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-xs text-coffee dark:text-[#E5B85C]">
                        {user.name}
                      </p>
                      <p className="text-[11px] text-charcoal-muted dark:text-dark-muted">
                        +91 {user.phone}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 text-xs font-semibold"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-2.5 btn-coffee dark:bg-gradient-to-b dark:from-[#ECC266] dark:to-[#D9A441] dark:text-[#0F172A] rounded-xl text-xs font-semibold"
                  >
                    Login / Register with OTP
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};