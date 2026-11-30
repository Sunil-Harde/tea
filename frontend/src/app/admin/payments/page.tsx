'use client';

import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Clock,
  AlertTriangle,
  MessageCircle,
  Download,
  Search,
  Filter,
  DollarSign,
  QrCode,
  Banknote,
  Send,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminPaymentsPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Unpaid' | 'Paid'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [reminderSentId, setReminderSentId] = useState<string | null>(null);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminOrders();
      if (res.success && res.data) {
        setOrders(res.data);
      }
    } catch (e) {
      console.error('Failed to load payments:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleMarkAsPaid = async (orderId: string) => {
    setUpdatingId(orderId);
    try {
      const res = await api.updateOrderStatus(orderId, {
        isPaid: true,
        paymentStatus: 'Paid',
      });
      if (res.success) {
        setOrders((prev) =>
          prev.map((ord) =>
            ord._id === orderId ? { ...ord, isPaid: true, paymentStatus: 'Paid' } : ord
          )
        );
      }
    } catch (err) {
      alert('Failed to update payment status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSendReminder = async (orderId: string, phone: string, amount: number) => {
    try {
      await api.sendPaymentReminder(orderId);
      setReminderSentId(orderId);
      setTimeout(() => setReminderSentId(null), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredOrders = orders.filter((ord) => {
    if (statusFilter === 'Unpaid' && ord.isPaid) return false;
    if (statusFilter === 'Paid' && !ord.isPaid) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchId = ord.orderId?.toLowerCase().includes(q);
      const matchName = (ord.shippingAddress?.fullName || ord.guestInfo?.name || '').toLowerCase().includes(q);
      const matchPhone = (ord.shippingAddress?.phone || ord.guestInfo?.phone || '').includes(q);
      return matchId || matchName || matchPhone;
    }
    return true;
  });

  const totalCollected = orders
    .filter((o) => o.isPaid && o.orderStatus !== 'Cancelled')
    .reduce((sum, o) => sum + (o.totalPrice || 0), 0);

  const totalPendingCod = orders
    .filter((o) => !o.isPaid && o.orderStatus !== 'Cancelled')
    .reduce((sum, o) => sum + (o.totalPrice || 0), 0);

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Page Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
          Payment Processing & COD Collections
        </h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Track verified digital payments, settle Cash on Delivery dues, and trigger instant WhatsApp payment alerts.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
              Total Online / Settled
            </span>
            <h3 className="text-2xl font-serif font-bold text-emerald-800 mt-1">
              ₹{totalCollected.toLocaleString('en-IN')}
            </h3>
            <span className="text-[11px] text-emerald-600 font-semibold block mt-0.5">
              Verified Razorpay & UPI
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
              Pending COD Collections
            </span>
            <h3 className="text-2xl font-serif font-bold text-amber-900 mt-1">
              ₹{totalPendingCod.toLocaleString('en-IN')}
            </h3>
            <span className="text-[11px] text-amber-700 font-semibold block mt-0.5">
              Due upon courier delivery
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Clock size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
              Active Payment Channels
            </span>
            <h3 className="text-lg font-serif font-bold text-stone-900 mt-1">
              UPI • Cards • COD
            </h3>
            <span className="text-[11px] text-stone-500 font-semibold block mt-0.5">
              Instant QR & NetBanking
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <CreditCard size={24} />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-3 text-stone-400" />
          <input
            type="text"
            placeholder="Search order ID, patron, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:ring-1 focus:ring-amber-500 text-xs"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          {(['All', 'Unpaid', 'Paid'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3.5 py-1.5 rounded-xl font-bold transition text-xs ${
                statusFilter === filter
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-[#FAF8F5] border-b border-stone-100 text-stone-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Method</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Collection Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-stone-400">
                    Loading payments ledger...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-stone-400">
                    No matching payment transactions found.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => {
                  const phone = ord.shippingAddress?.phone || ord.guestInfo?.phone;
                  const cleanPhone = phone ? phone.replace(/[^0-9]/g, '') : '';
                  const customerName = ord.shippingAddress?.fullName || ord.guestInfo?.name || 'Patron';

                  const waReminderLink = `https://wa.me/91${cleanPhone.slice(-10)}?text=${encodeURIComponent(
                    `Namaste ${customerName}! This is a friendly reminder regarding your Tiranga Tea & Healthy Snacks order #${ord.orderId}. Outstanding balance is ₹${ord.totalPrice}. Please keep cash ready for delivery or pay via UPI. Thank you!`
                  )}`;

                  return (
                    <tr key={ord._id} className="hover:bg-amber-50/30 transition">
                      <td className="p-4 font-mono font-bold text-stone-900">
                        #{ord.orderId}
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-stone-900">{customerName}</p>
                        <p className="text-[11px] text-stone-400">+91 {cleanPhone.slice(-10)}</p>
                      </td>
                      <td className="p-4 font-bold text-stone-700">
                        {ord.paymentMethod}
                      </td>
                      <td className="p-4 font-bold text-stone-900 text-sm">
                        ₹{ord.totalPrice}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            ord.isPaid
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {ord.isPaid ? 'PAID / SETTLED' : 'PENDING COD'}
                        </span>
                      </td>
                      <td className="p-4 text-center space-x-2">
                        {!ord.isPaid ? (
                          <>
                            <button
                              onClick={() => handleMarkAsPaid(ord._id)}
                              disabled={updatingId === ord._id}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition shadow-xs disabled:opacity-50"
                            >
                              {updatingId === ord._id ? 'Updating...' : 'Mark as Paid'}
                            </button>
                            <a
                              href={waReminderLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-[11px] transition shadow-xs"
                            >
                              <MessageCircle size={12} />
                              <span>Remind</span>
                            </a>
                          </>
                        ) : (
                          <span className="text-[11px] font-bold text-emerald-700 flex items-center justify-center space-x-1">
                            <CheckCircle2 size={13} />
                            <span>Payment Verified</span>
                          </span>
                        )}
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
