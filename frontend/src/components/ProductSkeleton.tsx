import React from 'react';

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-[18px] border border-tea-sage/20 dark:border-dark-border p-2.5 sm:p-4 space-y-3 overflow-hidden shadow-xs animate-pulse">
      {/* Image Skeleton */}
      <div className="w-full aspect-square rounded-[14px] bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />

      {/* Badges / Category */}
      <div className="flex items-center justify-between pt-1">
        <div className="w-16 h-3.5 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
        <div className="w-10 h-3.5 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
      </div>

      {/* Title */}
      <div className="space-y-1">
        <div className="w-full h-4 sm:h-5 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
        <div className="w-3/4 h-3.5 rounded-md bg-gray-100 dark:bg-slate-800 shimmer-skeleton" />
      </div>

      {/* Weight options */}
      <div className="flex space-x-1.5 pt-0.5">
        <div className="w-12 h-5 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
        <div className="w-12 h-5 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
      </div>

      {/* Price & Action Button */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-slate-800">
        <div className="w-16 h-5 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
        <div className="w-20 h-8 rounded-lg bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
      </div>
    </div>
  );
};

export const ProductGridSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};

export const ProductDetailSkeleton: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="w-full aspect-square rounded-3xl bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
        <div className="space-y-5">
          <div className="w-32 h-6 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
          <div className="w-3/4 h-10 rounded-lg bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
          <div className="w-48 h-6 rounded-md bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
          <div className="w-full h-24 rounded-2xl bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
          <div className="w-full h-12 rounded-2xl bg-gray-200 dark:bg-slate-800 shimmer-skeleton" />
        </div>
      </div>
    </div>
  );
};
