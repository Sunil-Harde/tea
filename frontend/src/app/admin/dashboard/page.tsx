'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  CreditCard,
  PackageCheck,
  Truck,
  Clock,
  ArrowRight,
  Plus,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Download,
  MessageCircle,
  FileText,
  Boxes,
  Settings,
  RefreshCw,
  XCircle,
  ChevronRight,
  Store,
  DollarSign,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [reminderSentId, setReminderSentId] = useState<string | null>(null);

  const fetchOverview = async () => {
    try {
      const res = await api.getAdminOverview();
      if (res.success && res.data) {
        setData(res.data);
      }
    } catch (err) {
      console.error('Failed to load admin overview:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const handleExportCsv = () => {
    setExporting(true);
    const exportUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/admin/export-orders`;
    window.open(exportUrl, '_blank');
    setTimeout(() => setExporting(false), 2000);
  };

  const handleSendQuickReminder = async (orderId: string) => {
    try {
      await api.sendPaymentReminder(orderId);
      setReminderSentId(orderId);
      setTimeout(() => setReminderSentId(null), 3000);
    } catch (err) {
      console.error('Failed to send reminder', err);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-28 bg-stone-200/80 rounded-3xl" />
          ))}
        </div>
        <div className="h-72 bg-stone-200/80 rounded-3xl" />
      </div>
    );
  }

  const {
    totalSales = 0,
    totalOrders = 0,
    todayOrders = 0,
    todaySales = 0,
    pendingOrders = 0,
    completedOrders = 0,
    cancelledOrders = 0,
    pendingPayments = { count: 0, totalAmount: 0 },
    lowStockProducts = [],
    totalProducts = 0,
    totalCustomers = 0,
    recentOrders = [],
    orderStatusBreakdown = {},
    monthlySales = [],
  } = data || {};

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#1E293B] p-6 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-bold">
              Live Store Operational Status
            </span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mt-1">
            Tiranga Store Command Center
          </h2>
          <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
            Real-time fulfillment, revenue analytics, inventory alerts & automated customer WhatsApp dispatch.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={fetchOverview}
            className="p-2.5 rounded-xl border border-stone-200 dark:border-slate-700 hover:border-amber-500 text-stone-600 dark:text-slate-300 hover:text-amber-700 transition bg-white dark:bg-slate-800"
            title="Refresh Metrics"
          >
            <RefreshCw size={15} />
          </button>

          <button
            onClick={handleExportCsv}
            disabled={exporting}
            className="px-4 py-2.5 rounded-xl border border-stone-200 dark:border-slate-700 hover:border-stone-400 text-stone-700 dark:text-slate-300 text-xs font-bold flex items-center space-x-1.5 transition bg-white dark:bg-slate-800 shadow-xs"
          >
            <Download size={14} />
            <span>{exporting ? 'Exporting...' : 'Export CSV'}</span>
          </button>

          <Link
            href="/admin/products"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm transition"
          >
            <Plus size={14} />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* 1. Core Metrics Grid (All 8 key KPIs) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Metric 1: Today's Orders */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Today&apos;s Orders
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mt-1">
              {todayOrders}
            </h3>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold block mt-0.5">
              ₹{todaySales.toLocaleString('en-IN')} earned today
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold">
            <Clock size={22} />
          </div>
        </div>

        {/* Metric 2: Total Sales */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Total Gross Sales
            </span>
            <h3 className="text-2xl font-serif font-bold text-emerald-800 dark:text-emerald-400 mt-1">
              ₹{totalSales.toLocaleString('en-IN')}
            </h3>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold block mt-0.5">
              {totalOrders} lifetime orders
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
            <TrendingUp size={22} />
          </div>
        </div>

        {/* Metric 3: Pending Orders */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Pending Orders
            </span>
            <h3 className="text-2xl font-serif font-bold text-amber-700 dark:text-amber-400 mt-1">
              {pendingOrders}
            </h3>
            <span className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold block mt-0.5">
              Action & packing needed
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
            <PackageCheck size={22} />
          </div>
        </div>

        {/* Metric 4: Completed Orders */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Completed Orders
            </span>
            <h3 className="text-2xl font-serif font-bold text-emerald-700 dark:text-emerald-400 mt-1">
              {completedOrders}
            </h3>
            <span className="text-[11px] text-stone-500 dark:text-slate-400 font-semibold block mt-0.5">
              Successfully delivered
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 size={22} />
          </div>
        </div>

        {/* Metric 5: Cancelled Orders */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Cancelled Orders
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-700 dark:text-slate-300 mt-1">
              {cancelledOrders}
            </h3>
            <span className="text-[11px] text-stone-400 dark:text-slate-500 block mt-0.5">
              Returns & cancellations
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-slate-800 text-stone-500 dark:text-slate-400 flex items-center justify-center">
            <XCircle size={22} />
          </div>
        </div>

        {/* Metric 6: Pending Payments (COD) */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Pending Payments (COD)
            </span>
            <h3 className="text-2xl font-serif font-bold text-amber-900 dark:text-amber-300 mt-1">
              ₹{(pendingPayments.totalAmount || 0).toLocaleString('en-IN')}
            </h3>
            <span className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold block mt-0.5">
              {pendingPayments.count || 0} pending collection(s)
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-100/60 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 flex items-center justify-center">
            <CreditCard size={22} />
          </div>
        </div>

        {/* Metric 7: Total Customers */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Total Customers
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mt-1">
              {totalCustomers}
            </h3>
            <span className="text-[11px] text-stone-500 dark:text-slate-400 font-semibold block mt-0.5">
              Registered tea patrons
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center">
            <Users size={22} />
          </div>
        </div>

        {/* Metric 8: Total Products */}
        <div className="bg-white dark:bg-[#1E293B] p-5 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 dark:text-slate-400 uppercase tracking-wider block">
              Total Products
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mt-1">
              {totalProducts}
            </h3>
            <span className="text-[11px] text-stone-500 dark:text-slate-400 font-semibold block mt-0.5">
              Active healthy catalog
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Boxes size={22} />
          </div>
        </div>
      </div>

      {/* 2. Quick Action Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          href="/admin/products"
          className="p-4 rounded-2xl bg-white dark:bg-[#1E293B] border border-stone-200 dark:border-slate-800 hover:border-amber-400 hover:shadow-xs transition flex items-center space-x-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <Plus size={18} />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-xs text-stone-900 dark:text-white truncate">Add Product</p>
            <p className="text-[10px] text-stone-400 dark:text-slate-400 truncate">Create new listing</p>
          </div>
        </Link>

        <Link
          href="/admin/payments"
          className="p-4 rounded-2xl bg-white dark:bg-[#1E293B] border border-stone-200 dark:border-slate-800 hover:border-amber-400 hover:shadow-xs transition flex items-center space-x-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <CreditCard size={18} />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-xs text-stone-900 dark:text-white truncate">Collect COD</p>
            <p className="text-[10px] text-stone-400 dark:text-slate-400 truncate">₹{(pendingPayments.totalAmount || 0).toLocaleString('en-IN')} pending</p>
          </div>
        </Link>

        <Link
          href="/admin/inventory"
          className="p-4 rounded-2xl bg-white dark:bg-[#1E293B] border border-stone-200 dark:border-slate-800 hover:border-amber-400 hover:shadow-xs transition flex items-center space-x-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <Boxes size={18} />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-xs text-stone-900 dark:text-white truncate">Manage Stock</p>
            <p className="text-[10px] text-stone-400 dark:text-slate-400 truncate">Check stock levels</p>
          </div>
        </Link>

        <Link
          href="/admin/settings?tab=whatsapp"
          className="p-4 rounded-2xl bg-white dark:bg-[#1E293B] border border-stone-200 dark:border-slate-800 hover:border-amber-400 hover:shadow-xs transition flex items-center space-x-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <MessageCircle size={18} />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-xs text-stone-900 dark:text-white truncate">WhatsApp Desk</p>
            <p className="text-[10px] text-stone-400 dark:text-slate-400 truncate">+91 8390092632</p>
          </div>
        </Link>
      </div>

      {/* 3. Low Stock Alerts */}
      {lowStockProducts && lowStockProducts.length > 0 && (
        <div className="bg-red-50/70 border border-red-200 rounded-3xl p-5 text-xs text-red-900 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle size={18} className="text-red-600" />
              <h3 className="font-bold text-sm text-red-800">
                Low Stock Alerts (Restock Urgent)
              </h3>
            </div>
            <Link
              href="/admin/inventory"
              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold text-[11px] transition"
            >
              Update Stock →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {lowStockProducts.map((p: any) => (
              <div
                key={p._id}
                className="bg-white p-3.5 rounded-2xl border border-red-100 flex items-center justify-between shadow-xs"
              >
                <div>
                  <span className="font-bold text-stone-900 block truncate">{p.name}</span>
                  <span className="text-stone-500 text-[10px]">Price: ₹{p.price}</span>
                </div>
                <span className="px-2.5 py-1 bg-red-100 text-red-800 font-bold text-[10px] rounded-full">
                  Only {p.stock} Left
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Revenue Analytics & Operational Status Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue Velocity Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1E293B] rounded-3xl border border-stone-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-serif font-bold text-base text-stone-900 dark:text-white">
                Revenue Analytics & Monthly Sales
              </h3>
              <p className="text-[11px] text-stone-400 dark:text-slate-400">Total gross earnings and order velocities over recent periods</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-700/50">
              Healthy +34% MoM
            </span>
          </div>

          <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-6 px-2">
            {monthlySales.map((item: any, idx: number) => {
              const maxSale = 150000;
              const heightPercent = Math.min(100, Math.round((item.sales / maxSale) * 100));

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 opacity-0 group-hover:opacity-100 transition">
                    ₹{(item.sales / 1000).toFixed(0)}k
                  </span>
                  <div className="w-full bg-stone-100 dark:bg-slate-800 rounded-xl h-40 flex items-end overflow-hidden p-1">
                    <div
                      className="w-full bg-gradient-to-t from-amber-600 to-amber-500 rounded-lg group-hover:from-emerald-600 group-hover:to-emerald-500 transition-all duration-500"
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-stone-600 dark:text-slate-300">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Consignment Status Breakdown */}
        <div className="bg-white dark:bg-[#1E293B] rounded-3xl border border-stone-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
          <div className="border-b border-stone-100 dark:border-slate-800 pb-3">
            <h3 className="font-serif font-bold text-base text-stone-900 dark:text-white">
              Consignment Milestones
            </h3>
            <p className="text-[11px] text-stone-400 dark:text-slate-400">Live operational status distribution</p>
          </div>

          <div className="space-y-3 text-xs">
            {['Pending', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].map(
              (status) => {
                const count = orderStatusBreakdown[status] || 0;
                const pct = totalOrders > 0 ? Math.round((count / totalOrders) * 100) : 0;

                return (
                  <div key={status} className="space-y-1">
                    <div className="flex justify-between font-semibold">
                      <span className="text-stone-700 dark:text-slate-300">{status}</span>
                      <span className="text-stone-900 dark:text-white font-bold">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          status === 'Delivered'
                            ? 'bg-emerald-500'
                            : status === 'Cancelled'
                            ? 'bg-red-400'
                            : 'bg-amber-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* 5. Recent Orders & WhatsApp Dispatch Actions */}
      <div className="bg-white dark:bg-[#1E293B] rounded-3xl border border-stone-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-stone-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-serif font-bold text-base text-stone-900 dark:text-white">
              Recent Orders & Instant WhatsApp Notifications
            </h3>
            <p className="text-[11px] text-stone-400 dark:text-slate-400">
              One-click customer dispatch updates routed via official WhatsApp business number +91 8390092632
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:text-amber-800 flex items-center space-x-1"
          >
            <span>View All Orders</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-[#FAF8F5] dark:bg-slate-800/80 border-b border-stone-100 dark:border-slate-800 text-stone-500 dark:text-slate-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer & City</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4">Total</th>
                <th className="p-4 text-center">Instant WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-stone-400 dark:text-slate-500">
                    No orders placed yet.
                  </td>
                </tr>
              ) : (
                recentOrders.map((ord: any) => {
                  const phone = ord.shippingAddress?.phone || ord.guestInfo?.phone;
                  const cleanPhone = phone ? phone.replace(/[^0-9]/g, '') : '';
                  const customerName = ord.shippingAddress?.fullName || ord.guestInfo?.name || 'Valued Patron';
                  const waText = encodeURIComponent(
                    `Namaste ${customerName}! Update regarding your Tiranga Tea & Healthy Snacks order #${ord.orderId}:\nStatus: *${ord.orderStatus}*\nTotal: ₹${ord.totalPrice}\nDelivery to: ${ord.shippingAddress?.city || 'Your Address'}.\nThank you for choosing healthy organic living! 🍃`
                  );
                  const waLink = `https://wa.me/91${cleanPhone.slice(-10)}?text=${waText}`;

                  return (
                    <tr key={ord._id} className="hover:bg-amber-50/30 dark:hover:bg-slate-800/50 transition">
                      <td className="p-4 font-mono font-bold text-stone-900 dark:text-white">
                        #{ord.orderId}
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-stone-900 dark:text-white">{customerName}</p>
                        <span className="text-[11px] text-stone-400 dark:text-slate-400">
                          {ord.shippingAddress?.city || 'Local Delivery'} • +91 {cleanPhone.slice(-10)}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-stone-700 dark:text-slate-300">{ord.paymentMethod}</span>
                        <span
                          className={`block text-[10px] font-bold ${
                            ord.isPaid ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {ord.isPaid ? 'PAID' : 'COD PENDING'}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            ord.orderStatus === 'Delivered'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/50'
                              : ord.orderStatus === 'Shipped' || ord.orderStatus === 'Out for Delivery'
                              ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-700/50'
                              : ord.orderStatus === 'Cancelled'
                              ? 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700/50'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/50'
                          }`}
                        >
                          {ord.orderStatus}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-stone-900 text-sm">
                        ₹{ord.totalPrice}
                      </td>
                      <td className="p-4 text-center">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-xs transition"
                        >
                          <MessageCircle size={13} />
                          <span>WhatsApp</span>
                        </a>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
