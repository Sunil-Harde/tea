'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Truck, Search, Phone, ShieldCheck, Sparkles, AlertCircle, MessageCircle } from 'lucide-react';
import { OrderTimeline } from '@/components/OrderTimeline';
import { api } from '@/services/api';

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get('id') || '';

  const [orderId, setOrderId] = useState(initialOrderId);
  const [phone, setPhone] = useState('');
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (idToTrack?: string) => {
    const targetId = idToTrack || orderId;
    if (!targetId.trim()) {
      setError('Please provide your Order ID (e.g. TRG-84920)');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await api.trackOrder(targetId.trim(), phone.trim() || undefined);
      if (res.success && res.data) {
        setOrderData(res.data);
      } else {
        setError(res.message || 'Order not found');
        setOrderData(null);
      }
    } catch (err: any) {
      setError(err.message || 'No order found with the provided details');
      setOrderData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderId) {
      handleTrack(initialOrderId);
    }
  }, [initialOrderId]);

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-wider block">
          Real-Time Shipment Status
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-tea-dark dark:text-dark-text">
          Track Your Fresh Tea Consignment
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted max-w-lg mx-auto">
          Enter your Order ID (sent via SMS / WhatsApp) to see real-time packaging, courier dispatch, and live delivery updates.
        </p>
      </div>

      {/* Lookup Card */}
      <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-8 shadow-sm space-y-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleTrack();
          }}
          className="grid grid-cols-1 sm:grid-cols-12 gap-3"
        >
          <div className="sm:col-span-6 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
            <input
              type="text"
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value.toUpperCase())}
              placeholder="Order ID (e.g. TRG-84920)"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 text-xs sm:text-sm uppercase font-mono font-bold focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
            />
          </div>

          <div className="sm:col-span-4 relative">
            <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Registered Phone (optional)"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full h-full py-3 px-4 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition disabled:opacity-50 flex items-center justify-center space-x-1 min-h-[44px]"
            >
              <Truck size={16} />
              <span>{loading ? 'Locating...' : 'Track'}</span>
            </button>
          </div>
        </form>

        {/* Demo Test Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
          <span className="text-gray-500 dark:text-dark-muted font-medium">Quick Demo Samples:</span>
          <button
            type="button"
            onClick={() => {
              setOrderId('TRG-84920');
              handleTrack('TRG-84920');
            }}
            className="px-3 py-1 rounded-full bg-tea-mint dark:bg-emerald-950/70 text-tea-forest dark:text-emerald-300 border border-tea-sage/30 dark:border-emerald-700/50 font-semibold hover:bg-emerald-200 dark:hover:bg-emerald-900 transition text-[11px]"
          >
            🚚 TRG-84920 (Shipped)
          </button>
          <button
            type="button"
            onClick={() => {
              setOrderId('TRG-77319');
              handleTrack('TRG-77319');
            }}
            className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-700/50 font-semibold hover:bg-amber-100 dark:hover:bg-amber-900 transition text-[11px]"
          >
            📦 TRG-77319 (Delivered)
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-700/50 text-xs text-red-700 dark:text-red-300 flex items-center space-x-2">
            <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Visual Live Order Timeline Result */}
      {orderData && (
        <div className="space-y-6 animate-slide-up">
          <OrderTimeline
            currentStatus={orderData.orderStatus}
            timeline={orderData.statusTimeline}
            estimatedDelivery={orderData.estimatedDelivery}
            courierName={orderData.courierName}
            trackingNumber={orderData.trackingNumber}
          />

          {/* Shipment Items Preview */}
          <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-tea-dark dark:text-dark-text uppercase tracking-wider">
              Items in this Consignment
            </h4>
            <div className="divide-y divide-gray-100 dark:divide-slate-800 text-xs">
              {orderData.orderItems?.map((it: any, idx: number) => (
                <div key={idx} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-tea-dark dark:text-dark-text">{it.name}</span>
                    <span className="text-[10px] text-gray-500 dark:text-dark-muted block">
                      Size: {it.weight} • Qty: {it.quantity}
                    </span>
                  </div>
                  <span className="font-bold text-tea-dark dark:text-dark-text">₹{it.price * it.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-gray-500 dark:text-dark-muted">Destination: <strong className="text-tea-dark dark:text-dark-text">{orderData.shippingCity}</strong></span>
              <div className="flex items-center space-x-2">
                {orderData.canCancel && (
                  <button
                    onClick={async () => {
                      if (window.confirm(`Are you sure you want to cancel Order #${orderData.orderId}?`)) {
                        try {
                          const res = await api.cancelOrder(orderData._id, 'Cancelled via Track Order');
                          if (res.success) {
                            alert('Your order has been cancelled.');
                            handleTrack(orderData.orderId);
                          }
                        } catch (e: any) {
                          alert(e.message || 'Failed to cancel');
                        }
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 font-semibold"
                  >
                    Cancel Order
                  </button>
                )}
                <a
                  href={`https://wa.me/918390092632?text=${encodeURIComponent(
                    `Hi Tiranga Team, I have a query about my order #${orderData.orderId}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline flex items-center space-x-1"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp Delivery Query</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-gray-400 animate-pulse">
          Loading Tracking Console...
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
