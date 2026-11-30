'use client';

import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  BarChart3,
  Users,
  Repeat,
  Smartphone,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.getAdminOverview();
        if (res.success && res.data) {
          setData(res.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  const { totalSales = 0, totalOrders = 0, totalCustomers = 0, monthlySales = [] } =
    data || {};

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
          Store Analytics & Growth Metrics
        </h2>
        <p className="text-xs text-stone-500 mt-0.5">
          In-depth insights into customer acquisition, repeat tea subscriptions, average basket value, and traffic channels.
        </p>
      </div>

      {/* High-level Growth Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
            Annual Run Rate (ARR)
          </span>
          <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            ₹18.4 Lakh
          </h3>
          <span className="text-[11px] text-emerald-600 font-semibold block mt-0.5">
            +32% projected growth
          </span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
            Average Order Value
          </span>
          <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            ₹{totalOrders > 0 ? Math.round(totalSales / totalOrders) : 485}
          </h3>
          <span className="text-[11px] text-amber-600 font-semibold block mt-0.5">
            ₹499 free shipping incentive
          </span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
            Customer Retention
          </span>
          <h3 className="text-2xl font-serif font-bold text-emerald-800 mt-1">
            68.4%
          </h3>
          <span className="text-[11px] text-emerald-600 font-semibold block mt-0.5">
            High repeat tea drinkers
          </span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
            Mobile Checkout Ratio
          </span>
          <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            84.2%
          </h3>
          <span className="text-[11px] text-blue-600 font-semibold block mt-0.5">
            Optimized for smartphones
          </span>
        </div>
      </div>

      {/* Revenue Trajectory & Traffic Source Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <h3 className="font-serif font-bold text-base text-stone-900">
                Quarterly Revenue Velocity
              </h3>
              <p className="text-[11px] text-stone-400">Monthly trajectory across all healthy orders</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Consistent MoM Growth
            </span>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2">
            {monthlySales.map((item: any, idx: number) => {
              const max = 150000;
              const height = Math.min(100, Math.round((item.sales / max) * 100));

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-bold text-emerald-700 opacity-0 group-hover:opacity-100 transition">
                    ₹{(item.sales / 1000).toFixed(0)}k
                  </span>
                  <div className="w-full bg-stone-100 rounded-xl h-40 flex items-end overflow-hidden p-1">
                    <div
                      className="w-full bg-gradient-to-t from-amber-600 to-amber-500 rounded-lg group-hover:from-emerald-600 group-hover:to-emerald-500 transition-all duration-500"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-stone-600">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="border-b border-stone-100 pb-3">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Customer Acquisition Channels
            </h3>
            <p className="text-[11px] text-stone-400">Where patrons discover Tiranga Tea</p>
          </div>

          <div className="space-y-3 text-xs">
            {[
              { channel: 'WhatsApp Concierge & Word-of-Mouth', pct: 45, color: 'bg-emerald-500' },
              { channel: 'Direct / Return Patrons', pct: 30, color: 'bg-amber-600' },
              { channel: 'Local Kolhapur Rankala Referrals', pct: 15, color: 'bg-blue-500' },
              { channel: 'Organic Google Search', pct: 10, color: 'bg-purple-500' },
            ].map((item) => (
              <div key={item.channel} className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-stone-700">{item.channel}</span>
                  <span className="text-stone-900 font-bold">{item.pct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
