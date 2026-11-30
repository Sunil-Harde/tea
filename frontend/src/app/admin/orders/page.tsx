'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  PackageCheck,
  Search,
  Filter,
  Truck,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Eye,
  X,
  MessageCircle,
  Download,
  CreditCard,
  Bell,
  MapPin,
  Clock,
} from 'lucide-react';
import { Order } from '@/types';
import { api } from '@/services/api';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [exporting, setExporting] = useState(false);

  // Selected Order for Status Update Modal
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState('Shipped');
  const [statusComment, setStatusComment] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [courierName, setCourierName] = useState('BlueDart Express');
  const [markPaid, setMarkPaid] = useState(false);
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminOrders({
        status: statusFilter !== 'All' ? statusFilter : undefined,
        paymentStatus: paymentFilter !== 'All' ? paymentFilter : undefined,
        search: search.trim() || undefined,
      });
      if (res.success && res.data) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, paymentFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrders();
  };

  const handleExportCsv = () => {
    setExporting(true);
    const exportUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/admin/export-orders`;
    window.open(exportUrl, '_blank');
    setTimeout(() => setExporting(false), 2000);
  };

  const openStatusModal = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.orderStatus);
    setTrackingNumber(order.trackingNumber || '');
    setCourierName(order.courierName || 'BlueDart Express');
    setMarkPaid(order.isPaid);
    setStatusComment('');
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    setUpdating(true);
    try {
      const res = await api.updateOrderStatus(selectedOrder._id, {
        status: newStatus,
        comment: statusComment || `Consignment status updated to ${newStatus}`,
        trackingNumber: trackingNumber || undefined,
        courierName: courierName || undefined,
        markPaid,
      });

      if (res.success) {
        setSelectedOrder(null);
        fetchOrders();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update order status');
    } finally {
      setUpdating(false);
    }
  };

  const handleSendReminder = async (orderId: string) => {
    try {
      const res = await api.sendPaymentReminder(orderId);
      if (res.success && res.whatsappReminderUrl) {
        window.open(res.whatsappReminderUrl, '_blank');
        fetchOrders();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to trigger reminder');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-tea-dark dark:text-white">
            Consignment Dispatch & Fulfillment Center
          </h2>
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Monitor orders, trigger milestone WhatsApp notices, manage COD collections & export data.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCsv}
            disabled={exporting}
            className="px-3.5 py-2 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-tea-forest text-xs font-bold flex items-center space-x-1.5 transition bg-white dark:bg-slate-800 text-tea-dark dark:text-white"
          >
            <Download size={13} />
            <span>{exporting ? 'Generating CSV...' : 'Export CSV'}</span>
          </button>

          {/* Search box */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Order ID or Patron..."
              className="pl-8 pr-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-xs text-tea-dark dark:text-white placeholder-gray-400 dark:placeholder-slate-500 w-44 sm:w-56 focus:outline-none focus:ring-1 focus:ring-tea-forest"
            />
          </form>

          {/* Milestone Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-xs font-semibold text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
          >
            <option value="All" className="dark:bg-slate-800">All Milestones</option>
            <option value="Confirmed" className="dark:bg-slate-800">Confirmed</option>
            <option value="Processing" className="dark:bg-slate-800">Processing</option>
            <option value="Packed" className="dark:bg-slate-800">Packed</option>
            <option value="Shipped" className="dark:bg-slate-800">Shipped</option>
            <option value="Out for Delivery" className="dark:bg-slate-800">Out for Delivery</option>
            <option value="Delivered" className="dark:bg-slate-800">Delivered</option>
            <option value="Cancelled" className="dark:bg-slate-800">Cancelled</option>
          </select>

          {/* Payment Filter */}
          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-xs font-semibold text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
          >
            <option value="All" className="dark:bg-slate-800">All Payments</option>
            <option value="Paid" className="dark:bg-slate-800">Paid</option>
            <option value="Pending" className="dark:bg-slate-800">COD / Pending</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-tea-sage/20 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-tea-cream/60 dark:bg-slate-800/80 border-b border-gray-100 dark:border-slate-800 text-gray-400 dark:text-slate-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer & Phone</th>
                <th className="p-4">Destination</th>
                <th className="p-4">Date</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4">Total</th>
                <th className="p-4 text-center">Fulfillment Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-400 dark:text-slate-500">
                    Loading consignments...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-400 dark:text-slate-500">
                    No orders found matching the filter criteria.
                  </td>
                </tr>
              ) : (
                orders.map((ord: any) => {
                  const phone = ord.shippingAddress?.phone || ord.guestInfo?.phone;
                  const cleanPhone = phone ? phone.replace(/[^0-9]/g, '') : '';
                  const waCustomerLink = ord.customerWhatsAppUrl || `https://wa.me/91${cleanPhone.slice(-10)}?text=${encodeURIComponent(`Namaste ${ord.shippingAddress?.fullName || 'Patron'}! Update regarding your Tiranga Tea order #${ord.orderId}: Status is *${ord.orderStatus}*.`)}`;

                  return (
                    <tr key={ord._id} className="hover:bg-tea-cream/30 dark:hover:bg-slate-800/40 transition">
                      <td className="p-4 font-mono font-bold text-tea-dark dark:text-white">
                        #{ord.orderId}
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-tea-dark dark:text-white">{ord.shippingAddress?.fullName || 'Guest'}</p>
                        <span className="text-[11px] text-gray-500 dark:text-slate-400 font-mono">+91 {cleanPhone.slice(-10)}</span>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-slate-300">
                        <span>{ord.shippingAddress?.city}, {ord.shippingAddress?.pincode}</span>
                        {ord.shippingAddress?.landmark && (
                          <span className="text-[10px] text-gray-400 dark:text-slate-400 block truncate max-w-xs">
                            Near: {ord.shippingAddress.landmark}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-gray-500 dark:text-slate-400 whitespace-nowrap">
                        {new Date(ord.createdAt).toLocaleDateString([], {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-gray-700 dark:text-slate-200">{ord.paymentMethod}</span>
                        <span
                          className={`block text-[10px] font-bold ${
                            ord.isPaid ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {ord.isPaid ? 'PAID' : `DUE (₹${ord.remainingBalance || ord.totalPrice})`}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                            ord.orderStatus === 'Delivered'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border dark:border-emerald-700/50'
                              : ord.orderStatus === 'Shipped' || ord.orderStatus === 'Out for Delivery'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 dark:border dark:border-blue-700/50'
                              : ord.orderStatus === 'Cancelled'
                              ? 'bg-red-100 text-red-700 dark:bg-red-950/80 dark:text-red-300 dark:border dark:border-red-700/50'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 dark:border dark:border-amber-700/50'
                          }`}
                        >
                          {ord.orderStatus}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-tea-forest dark:text-emerald-400 text-sm whitespace-nowrap">
                        ₹{ord.totalPrice}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center space-x-1.5">
                          {/* Update Milestone Modal Trigger */}
                          <button
                            onClick={() => openStatusModal(ord)}
                            className="px-2.5 py-1.5 rounded-lg emerald-gradient-bg text-white font-bold text-[11px] hover:shadow-xs transition"
                          >
                            Update
                          </button>

                          {/* WhatsApp Customer Milestone Notice */}
                          <a
                            href={waCustomerLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Send WhatsApp milestone notification"
                            className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition"
                          >
                            <MessageCircle size={14} />
                          </a>

                          {/* Payment Reminder Button for Unpaid COD */}
                          {!ord.isPaid && ord.orderStatus !== 'Cancelled' && (
                            <button
                              onClick={() => handleSendReminder(ord._id)}
                              title="Send WhatsApp payment reminder"
                              className="p-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition"
                            >
                              <Bell size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status Update Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl z-10 space-y-5 animate-slide-up text-xs">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">Dispatch Management</span>
                <h3 className="font-serif font-bold text-base text-tea-dark dark:text-white">
                  Order #{selectedOrder.orderId}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 text-gray-400 hover:text-gray-700 dark:hover:text-slate-200"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick Customer Recap */}
            <div className="p-3.5 rounded-2xl bg-tea-cream/60 dark:bg-slate-800/60 border border-tea-sage/20 dark:border-slate-700/60 space-y-1 text-tea-dark dark:text-slate-200">
              <p>
                <strong>Customer:</strong> {selectedOrder.shippingAddress?.fullName} (Ph: {selectedOrder.shippingAddress?.phone})
              </p>
              <p>
                <strong>Address:</strong> {selectedOrder.shippingAddress?.street}, {selectedOrder.shippingAddress?.landmark ? `Near: ${selectedOrder.shippingAddress.landmark}, ` : ''}{selectedOrder.shippingAddress?.city} - {selectedOrder.shippingAddress?.pincode}
              </p>
              {selectedOrder.deliveryInstructions && (
                <p className="text-tea-forest dark:text-emerald-400">
                  <strong>Instructions:</strong> {selectedOrder.deliveryInstructions}
                </p>
              )}
              <p>
                <strong>Items:</strong> {selectedOrder.orderItems.map((i) => `${i.name} (${i.weight}) x${i.quantity}`).join(', ')}
              </p>
            </div>

            <form onSubmit={handleUpdateStatus} className="space-y-4">
              <div>
                <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">
                  Change Consignment Milestone *
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-tea-forest bg-white dark:bg-slate-800 text-tea-dark dark:text-white"
                >
                  <option value="Confirmed" className="dark:bg-slate-800">Confirmed</option>
                  <option value="Processing" className="dark:bg-slate-800">Processing (Measuring & Sealing)</option>
                  <option value="Packed" className="dark:bg-slate-800">Packed in Moisture Barrier Foil</option>
                  <option value="Shipped" className="dark:bg-slate-800">Shipped from Kolhapur Hub</option>
                  <option value="Out for Delivery" className="dark:bg-slate-800">Out for Delivery (Courier Exec)</option>
                  <option value="Delivered" className="dark:bg-slate-800">Delivered Successfully</option>
                  <option value="Cancelled" className="dark:bg-slate-800">Cancelled</option>
                </select>
              </div>

              {/* Mark as Paid Checkbox */}
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-100 dark:border-emerald-800/50 flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="markPaidCheckbox"
                  checked={markPaid}
                  onChange={(e) => setMarkPaid(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
                <label htmlFor="markPaidCheckbox" className="font-bold text-emerald-900 dark:text-emerald-200 cursor-pointer">
                  Mark as Paid in Full (Cash collected or verified UPI transfer)
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">
                    Courier Partner
                  </label>
                  <input
                    type="text"
                    value={courierName}
                    onChange={(e) => setCourierName(e.target.value)}
                    placeholder="e.g. BlueDart Express"
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">
                    AWB / Tracking Number
                  </label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="e.g. BD-MUM-8921"
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white font-mono focus:outline-none focus:ring-1 focus:ring-tea-forest"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">
                  Milestone Note / Tracking Log
                </label>
                <input
                  type="text"
                  value={statusComment}
                  onChange={(e) => setStatusComment(e.target.value)}
                  placeholder="e.g. Dispatched from Kolhapur atelier via BlueDart Air"
                  className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="submit"
                  disabled={updating}
                  className="flex-1 py-3 emerald-gradient-bg text-white font-bold rounded-xl hover:shadow-gold transition disabled:opacity-50"
                >
                  {updating ? 'Saving Status...' : 'Confirm Status Update'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="px-5 py-3 border border-gray-300 dark:border-slate-700 text-gray-600 dark:text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
