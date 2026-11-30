'use client';

import React, { useState } from 'react';
import { Star, CheckCircle2, ShieldCheck, Trash2, Eye, Filter } from 'lucide-react';

interface ReviewItem {
  id: string;
  customerName: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  isVerifiedBuyer: boolean;
  status: 'Approved' | 'Pending' | 'Hidden';
}

const initialReviews: ReviewItem[] = [
  {
    id: 'rev-1',
    customerName: 'Ananya Sharma',
    productName: 'Gulachi Green Tea',
    rating: 5,
    comment: 'The aroma is exceptionally refreshing! Pure mountain leaf goodness with zero artificial bitterness.',
    date: '24 Nov 2026',
    isVerifiedBuyer: true,
    status: 'Approved',
  },
  {
    id: 'rev-2',
    customerName: 'Rahul Patil',
    productName: 'Honey Green Tea',
    rating: 5,
    comment: 'Subtle sweet honey notes blended with healthy green tea. Packaging and express delivery from Kolhapur was super fast!',
    date: '23 Nov 2026',
    isVerifiedBuyer: true,
    status: 'Approved',
  },
  {
    id: 'rev-3',
    customerName: 'Sneha Deshmukh',
    productName: 'Peanuts with Jaggery Laddu',
    rating: 5,
    comment: 'Tastes like authentic homemade jaggery chikki lads! Absolutely healthy evening snack with zero refined sugar.',
    date: '22 Nov 2026',
    isVerifiedBuyer: true,
    status: 'Approved',
  },
  {
    id: 'rev-4',
    customerName: 'Vikram Joshi',
    productName: 'Sprouts Bhel',
    rating: 4,
    comment: 'Very fresh crunchy sprouts and tangy healthy dressing. Great post-workout snack.',
    date: '21 Nov 2026',
    isVerifiedBuyer: true,
    status: 'Approved',
  },
  {
    id: 'rev-5',
    customerName: 'Priya Kadam',
    productName: 'Fresh Healthy Salad',
    rating: 5,
    comment: 'Super fresh, clean greens and crisp veggies. Will order again every morning!',
    date: '20 Nov 2026',
    isVerifiedBuyer: true,
    status: 'Approved',
  },
];

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const handleToggleStatus = (id: string, current: string) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: current === 'Approved' ? 'Hidden' : 'Approved' }
          : r
      )
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this customer review?')) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const filtered = reviews.filter((r) =>
    filterStatus === 'All' ? true : r.status === filterStatus
  );

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
          Customer Reviews & Testimonial Moderation
        </h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Moderate verified buyer feedback, ratings, and testimonials displayed on product pages.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          {['All', 'Approved', 'Hidden'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3.5 py-1.5 rounded-xl font-bold transition text-xs ${
                filterStatus === status
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <span className="text-stone-400 font-semibold text-[11px]">
          Showing {filtered.length} patron review(s)
        </span>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((r) => (
          <div
            key={r.id}
            className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-stone-900">{r.customerName}</h4>
                  <p className="text-[11px] text-amber-700 font-semibold">{r.productName}</p>
                </div>
                <span className="text-[10px] text-stone-400">{r.date}</span>
              </div>

              {/* Star Rating */}
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < r.rating ? 'text-amber-500 fill-amber-400' : 'text-stone-200'
                    }
                  />
                ))}
                {r.isVerifiedBuyer && (
                  <span className="ml-2 text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 border border-emerald-200">
                    <CheckCircle2 size={10} className="text-emerald-600" />
                    <span>Verified Buyer</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-stone-700 italic leading-relaxed">
                &ldquo;{r.comment}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  r.status === 'Approved'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                {r.status}
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleToggleStatus(r.id, r.status)}
                  className="px-3 py-1 rounded-lg border border-stone-200 hover:border-amber-500 text-stone-700 text-[11px] font-bold transition"
                >
                  {r.status === 'Approved' ? 'Hide Review' : 'Approve'}
                </button>
                <button
                  onClick={() => handleDelete(r.id)}
                  className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
                  title="Delete Review"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
