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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide storefront navbar inside /admin workspace
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const isHome = pathname === '/';
  // Transparent on Home page before scrolling (solid white on scroll, search, or mobile drawer)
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
      <div className="relative z-40 w-full bg-coffee-dark text-cream/90 text-[11px] sm:text-xs py-2 px-4">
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

      {/* 2. Main Sticky Navbar — fully transparent over Home hero, solid white on scroll */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${isHome ? '-mb-16 sm:-mb-20' : ''
          } ${isTransparent
            ? 'bg-transparent border-b-0 shadow-none'
            : 'bg-white/95 backdrop-blur-md border-b border-cream-beige shadow-sm'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            {/* Mobile Hamburger + Logo */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2 rounded-xl transition ${isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-coffee hover:bg-cream'
                  }`}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

              <Logo size="md" variant={isTransparent ? 'dark' : 'light'} />
            </div>

            {/* Desktop Navigation Links */}
            <nav
              className={`hidden lg:flex items-center space-x-6 xl:space-x-7 text-[13px] font-medium transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-charcoal'
                }`}
            >
              <Link
                href="/"
                className={`py-2 transition ${pathname === '/'
                  ? isTransparent
                    ? 'text-[#E5B85C] font-bold border-b-2 border-[#E5B85C]'
                    : 'text-coffee font-bold border-b-2 border-honey'
                  : isTransparent
                    ? 'hover:text-[#E5B85C]'
                    : 'hover:text-coffee'
                  }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                className={`py-2 transition ${pathname === '/about'
                  ? 'text-coffee font-bold border-b-2 border-honey'
                  : isTransparent
                    ? 'hover:text-[#E5B85C]'
                    : 'hover:text-coffee'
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
                  className={`flex items-center space-x-1 transition ${pathname?.startsWith('/shop') || pathname?.startsWith('/product')
                    ? 'text-coffee font-bold'
                    : isTransparent
                      ? 'hover:text-[#E5B85C]'
                      : 'hover:text-coffee'
                    }`}
                >
                  <span>Shop</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${shopDropdownOpen ? 'rotate-180 text-honey-dark' : ''
                      }`}
                  />
                </Link>

                {shopDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[540px] bg-white rounded-2xl shadow-luxury border border-cream-beige p-5 z-50 animate-slide-up text-charcoal">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-cream-beige">
                      <span className="text-xs font-bold text-black uppercase tracking-wider">
                        Our Curated Collection (10 Items)
                      </span>
                      <Link
                        href="/shop"
                        onClick={() => setShopDropdownOpen(false)}
                        className="text-xs font-bold text-honey-dark hover:text-coffee flex items-center space-x-1"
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
                          className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-cream transition group border border-transparent hover:border-cream-beige"
                        >
                          <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              className="object-cover group-hover:scale-105 transition"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-black truncate group-hover:text-coffee">
                              {p.name}
                            </h4>
                            <div className="flex items-center justify-between mt-0.5">
                              <span className="text-[10px] text-gray-600 ">{p.category}</span>
                              <span className="text-xs font-bold text-gray-900">{p.price}</span>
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
                  className={`py-2 transition ${pathname === item.href
                    ? 'text-coffee font-bold border-b-2 border-honey'
                    : isTransparent
                      ? 'hover:text-[#E5B85C]'
                      : 'hover:text-coffee'
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* My Account Dropdown */}
              <div className="relative py-2">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className={`flex items-center space-x-1 transition ${isTransparent ? 'hover:text-[#E5B85C]' : 'hover:text-coffee'
                    }`}
                >
                  <span>My Account</span>
                  <ChevronDown
                    size={14}
                    className={isTransparent ? 'text-white/80' : 'text-charcoal-muted'}
                  />
                </button>

                {userDropdown && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-luxury border border-cream-beige py-2 z-50 text-xs text-charcoal animate-slide-up"
                    onMouseLeave={() => setUserDropdown(false)}
                    onClick={() => setUserDropdown(false)}
                  >
                    {user ? (
                      <>
                        <div className="px-4 py-2.5 border-b border-cream-beige bg-cream/60">
                          <p className="font-bold text-coffee">{user.name}</p>
                          <p className="text-charcoal-muted truncate text-[11px]">
                            {user.phone || user.email}
                          </p>
                        </div>
                        {isAdmin && (
                          <Link
                            href="/admin"
                            className="flex items-center space-x-2 px-4 py-2.5 text-coffee font-bold hover:bg-cream transition"
                          >
                            <LayoutDashboard size={14} className="text-honey-dark" />
                            <span>Admin Dashboard</span>
                          </Link>
                        )}
                        <Link
                          href="/account"
                          className="flex items-center space-x-2 px-4 py-2 text-charcoal hover:bg-cream transition"
                        >
                          <User size={14} />
                          <span>My Orders &amp; Khata</span>
                        </Link>
                        <Link
                          href="/track-order"
                          className="flex items-center space-x-2 px-4 py-2 text-charcoal hover:bg-cream transition"
                        >
                          <Truck size={14} />
                          <span>Track Order</span>
                        </Link>
                        <div className="border-t border-cream-beige mt-1 pt-1">
                          <button
                            onClick={logout}
                            className="w-full flex items-center space-x-2 px-4 py-2 text-red-700 hover:bg-red-50 text-left transition"
                          >
                            <LogOut size={14} />
                            <span>Logout</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="p-3.5 space-y-2.5">
                        <p className="text-charcoal-muted text-[11px]">
                          Sign in to view your orders, wishlist, and Khata ledger.
                        </p>
                        <Link
                          href="/auth/login"
                          className="block text-center py-2.5 btn-coffee rounded-xl font-semibold text-xs"
                        >
                          Login / Register
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </nav>

            {/* Right Action Icons: Search, Wishlist, Cart */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`p-2 rounded-full transition ${isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-coffee hover:bg-cream'
                  }`}
                aria-label="Search"
                title="Search"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className={`hidden sm:inline-flex p-2 rounded-full transition relative ${isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-coffee hover:bg-cream'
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
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-full border transition relative ${isTransparent
                  ? 'bg-white/15 hover:bg-white/25 border-white/25 text-white backdrop-blur-sm'
                  : 'bg-cream hover:bg-cream-beige border-cream-beige text-coffee'
                  }`}
                aria-label="Shopping Cart"
                title="Cart"
              >
                <div className="relative">
                  <ShoppingBag
                    size={19}
                    className={isTransparent ? 'text-white' : 'text-coffee'}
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
                className="pb-4 pt-1 border-t border-cream-beige flex items-center gap-2 overflow-hidden"
              >
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-muted"
                  />
                  <input
                    type="text"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    placeholder="Search Gulachi Green Tea, Honey Green Tea, Sprouts Bhel, Oats..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-cream border border-cream-beige text-xs sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-honey"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 btn-coffee text-xs font-semibold rounded-full"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="px-3 py-2 text-xs text-charcoal-muted hover:text-coffee"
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
              className="lg:hidden bg-white border-b border-cream-beige px-5 py-5 space-y-4 shadow-luxury max-h-[82vh] overflow-y-auto"
            >
              <nav className="flex flex-col space-y-2.5 text-sm font-medium text-charcoal">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream text-coffee font-semibold"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream"
                >
                  About Us
                </Link>

                <div className="py-2 px-3 rounded-xl bg-cream/60 border border-cream-beige space-y-2">
                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-bold text-coffee flex items-center justify-between text-xs uppercase tracking-wider"
                  >
                    <span>Shop All 10 Products</span>
                    <ArrowRight size={14} className="text-honey-dark" />
                  </Link>
                  <div className="grid grid-cols-1 gap-1.5 text-xs">
                    {approvedCatalog.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/product/${p.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-1 flex items-center justify-between text-charcoal hover:text-coffee"
                      >
                        <span className="truncate pr-2">{p.name}</span>
                        <span className="font-bold text-coffee">{p.price}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/track-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream flex items-center space-x-2"
                >
                  <Truck size={16} className="text-honey-dark" />
                  <span>Track Order</span>
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream"
                >
                  Contact Us
                </Link>

                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream flex items-center justify-between"
                >
                  <span>Wishlist</span>
                  <span className="text-xs font-bold text-coffee">{wishlistIds.length}</span>
                </Link>

                <Link
                  href={user ? '/account' : '/auth/login'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-xl hover:bg-cream"
                >
                  My Account
                </Link>

                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-3 bg-coffee text-honey-light rounded-xl font-bold flex items-center space-x-2"
                  >
                    <LayoutDashboard size={16} />
                    <span>Admin Dashboard</span>
                  </Link>
                )}
              </nav>

              <div className="pt-3 border-t border-cream-beige">
                {user ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-xs text-coffee">{user.name}</p>
                      <p className="text-[11px] text-charcoal-muted">+91 {user.phone}</p>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-2.5 btn-coffee rounded-xl text-xs font-semibold"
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