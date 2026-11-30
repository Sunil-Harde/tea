'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  Sparkles,
  Filter,
  Check,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { ProductCardSkeleton } from '@/components/ProductSkeleton';
import { PureVegBadge } from '@/components/PureVegBadge';
import { Product, Category } from '@/types';
import { api } from '@/services/api';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'popular');
  const [isCombo, setIsCombo] = useState(searchParams.get('isCombo') === 'true');
  const [isBestSeller, setIsBestSeller] = useState(searchParams.get('isBestSeller') === 'true');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    // Fetch categories once
    api.getCategories().then((res) => {
      if (res.success && res.data) setCategories(res.data);
    });
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params: Record<string, any> = {};
        if (keyword) params.keyword = keyword;
        if (selectedCategory) params.category = selectedCategory;
        if (sort) params.sort = sort;
        if (isCombo) params.isCombo = true;
        if (isBestSeller) params.isBestSeller = true;

        if (priceRange === 'under-300') {
          params.maxPrice = 300;
        } else if (priceRange === '300-600') {
          params.minPrice = 300;
          params.maxPrice = 600;
        } else if (priceRange === 'above-600') {
          params.minPrice = 600;
        }

        const res = await api.getProducts(params);
        if (res.success && res.data) {
          setProducts(res.data);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword, selectedCategory, sort, isCombo, isBestSeller, priceRange]);

  const clearFilters = () => {
    setKeyword('');
    setSelectedCategory('');
    setSort('popular');
    setIsCombo(false);
    setIsBestSeller(false);
    setPriceRange('all');
    router.push('/shop');
  };

  const hasActiveFilters =
    keyword || selectedCategory || isCombo || isBestSeller || priceRange !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="border-b border-tea-sage/20 dark:border-dark-border pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider block">
              Pure Mountain Harvest
            </span>
            <PureVegBadge variant="pill" size="sm" />
          </div>
          <h1 className="title-section font-serif font-bold text-tea-dark dark:text-dark-text mt-1">
            Tea & Healthy Snacks Catalog
          </h1>
          <p className="text-xs text-gray-500 dark:text-dark-muted mt-1 max-w-xl">
            Explore unfermented Himalayan whole leaf green teas, sun-dried citrus infusions, and 100% oil-free roasted sprouted snacks.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex items-center space-x-3">
          {/* Search box */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search by name, spice, benefit..."
              className="pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border text-xs text-tea-dark dark:text-dark-text placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-tea-forest w-48 sm:w-64 min-h-[44px]"
            />
            {keyword && (
              <button
                onClick={() => setKeyword('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="relative flex items-center bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl px-3 py-2 text-xs min-h-[44px]">
            <ArrowUpDown size={14} className="text-gray-400 dark:text-gray-500 mr-1.5" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent focus:outline-none text-tea-dark dark:text-dark-text font-medium cursor-pointer"
            >
              <option value="popular" className="dark:bg-dark-card dark:text-dark-text">Most Popular</option>
              <option value="price-asc" className="dark:bg-dark-card dark:text-dark-text">Price: Low to High</option>
              <option value="price-desc" className="dark:bg-dark-card dark:text-dark-text">Price: High to Low</option>
              <option value="rating" className="dark:bg-dark-card dark:text-dark-text">Highest Rated</option>
            </select>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-tea-dark text-white text-xs font-semibold flex items-center space-x-1 min-h-[44px] min-w-[44px] justify-center"
          >
            <Filter size={16} />
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside
          className={`lg:block ${
            mobileFilterOpen
              ? 'fixed inset-0 z-50 bg-white dark:bg-dark-bg p-6 overflow-y-auto block'
              : 'hidden'
          } lg:relative lg:p-0 lg:bg-transparent space-y-6`}
        >
          {/* Mobile close button */}
          <div className="lg:hidden flex items-center justify-between pb-4 border-b dark:border-dark-border">
            <h3 className="font-serif font-bold text-lg text-tea-dark dark:text-dark-text">Refine Catalog</h3>
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X size={20} />
            </button>
          </div>

          {/* Reset Filters */}
          {hasActiveFilters && (
            <div className="bg-tea-mint/50 dark:bg-emerald-950/40 p-3.5 rounded-2xl border border-tea-sage/20 dark:border-emerald-800/40 flex items-center justify-between text-xs">
              <span className="font-semibold text-tea-forest dark:text-emerald-400">Active Filters Applied</span>
              <button
                onClick={clearFilters}
                className="text-red-600 dark:text-red-400 font-bold hover:underline min-h-[44px] flex items-center"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Categories Filter */}
          <div className="bg-white dark:bg-dark-card p-5 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-xs dark:shadow-card-dark space-y-3">
            <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text uppercase tracking-wider">
              Botanical Categories
            </h4>
            <div className="space-y-1.5 text-xs">
              <button
                type="button"
                onClick={() => setSelectedCategory('')}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition flex items-center justify-between min-h-[44px] ${
                  selectedCategory === ''
                    ? 'bg-tea-forest text-white font-bold'
                    : 'text-gray-600 dark:text-dark-muted hover:bg-tea-cream dark:hover:bg-slate-800'
                }`}
              >
                <span>All Teas & Snacks</span>
                {selectedCategory === '' && <Check size={14} />}
              </button>
              {categories.map((c) => (
                <button
                  key={c._id}
                  type="button"
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition flex items-center justify-between min-h-[44px] ${
                    selectedCategory === c.slug
                      ? 'bg-tea-forest text-white font-bold'
                      : 'text-gray-600 dark:text-dark-muted hover:bg-tea-cream dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{c.name}</span>
                  {selectedCategory === c.slug && <Check size={14} />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="bg-white dark:bg-dark-card p-5 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-xs dark:shadow-card-dark space-y-3">
            <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text uppercase tracking-wider">
              Price Range
            </h4>
            <div className="space-y-1.5 text-xs">
              {[
                { id: 'all', label: 'All Prices' },
                { id: 'under-300', label: 'Under ₹300' },
                { id: '300-600', label: '₹300 - ₹600' },
                { id: 'above-600', label: 'Above ₹600 (Combos & Gift Tins)' },
              ].map((p) => (
                <label
                  key={p.id}
                  className="flex items-center space-x-2.5 text-gray-700 dark:text-dark-text cursor-pointer hover:text-tea-forest dark:hover:text-emerald-400 min-h-[44px]"
                >
                  <input
                    type="radio"
                    name="priceRange"
                    checked={priceRange === p.id}
                    onChange={() => setPriceRange(p.id)}
                    className="accent-tea-forest"
                  />
                  <span>{p.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Quick Badges Filter */}
          <div className="bg-white dark:bg-dark-card p-5 rounded-2xl border border-tea-sage/20 dark:border-dark-border shadow-xs dark:shadow-card-dark space-y-3">
            <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text uppercase tracking-wider">
              Special Collections
            </h4>
            <div className="space-y-2 text-xs">
              <label className="flex items-center space-x-2.5 cursor-pointer text-gray-700 dark:text-dark-text min-h-[44px]">
                <input
                  type="checkbox"
                  checked={isBestSeller}
                  onChange={(e) => setIsBestSeller(e.target.checked)}
                  className="rounded text-tea-forest focus:ring-tea-forest accent-tea-forest"
                />
                <span className="flex items-center space-x-1">
                  <Sparkles size={13} className="text-tea-gold" />
                  <span>Bestseller Blends Only</span>
                </span>
              </label>
              <label className="flex items-center space-x-2.5 cursor-pointer text-gray-700 dark:text-dark-text min-h-[44px]">
                <input
                  type="checkbox"
                  checked={isCombo}
                  onChange={(e) => setIsCombo(e.target.checked)}
                  className="rounded text-tea-forest focus:ring-tea-forest accent-tea-forest"
                />
                <span>Combo Offers & Gift Sets</span>
              </label>
            </div>
          </div>

          {/* Mobile view results button */}
          <div className="lg:hidden pt-4">
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-3.5 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl min-h-[44px]"
            >
              View Results ({products.length})
            </button>
          </div>
        </aside>

        {/* Product Cards Grid Area */}
        <main className="lg:col-span-3 space-y-6">
          {/* Active Status bar */}
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-dark-muted">
            <span>
              Showing <strong className="text-tea-dark dark:text-dark-text">{products.length}</strong> natural products
            </span>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-8 sm:p-12 text-center space-y-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center mx-auto">
                <Search size={24} />
              </div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-tea-dark dark:text-dark-text">No products found</h3>
              <p className="text-xs text-gray-500 dark:text-dark-muted max-w-sm mx-auto">
                We could not find any tea or snacks matching your current filters. Try resetting the filters or searching with a different term.
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 sm:py-3 bg-tea-forest text-white font-bold text-xs rounded-full hover:bg-tea-deep transition min-h-[44px]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-xs text-gray-400 animate-pulse">
          Loading Tea Garden Catalog...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
