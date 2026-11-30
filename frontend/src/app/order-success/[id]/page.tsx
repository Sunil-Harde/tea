'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  Truck,
  MessageCircle,
  Printer,
  ArrowRight,
  ShieldCheck,
  Package,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { Order } from '@/types';
import { api } from '@/services/api';

export default function OrderSuccessPage() {
  const params = useParams();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [ownerAlertUrl, setOwnerAlertUrl] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const res = await api.getOrderById(orderId);
        if (res.success && res.data) {
          setOrder(res.data);
          if (res.ownerWhatsAppAlertUrl) {
            setOwnerAlertUrl(res.ownerWhatsAppAlertUrl);
          }
          if (res.customerWhatsAppUrl) {
            setWhatsappUrl(res.customerWhatsAppUrl);
          }
        }

        if (!whatsappUrl) {
          const waRes = await api.getOrderWhatsAppLink(orderId);
          if (waRes.success && waRes.whatsappUrl) {
            setWhatsappUrl(waRes.whatsappUrl);
          }
        }
      } catch (err) {
        console.error('Failed to load order', err);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrderDetails();
    }
  }, [orderId]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center animate-pulse space-y-4">
        <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto" />
        <div className="h-6 bg-gray-200 rounded w-1/3 mx-auto" />
        <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
      {/* Celebratory Banner */}
      <div className="bg-white rounded-3xl border border-tea-sage/20 p-8 sm:p-12 text-center shadow-luxury space-y-4 relative overflow-hidden">
        {/* Glow behind checkmark */}
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-gold animate-bounce">
          <CheckCircle2 size={44} />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold text-tea-forest uppercase tracking-widest">
            Order Confirmed & Queued
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-tea-dark">
            Thank You for Savoring Tiranga!
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            Your mountain-fresh whole leaf tea order <strong className="text-tea-dark font-mono font-bold">#{order?.orderId || orderId}</strong> has been received and is being prepared in our climate-sealed packaging room.
          </p>
        </div>

        {/* Priority Actions: Customer WhatsApp, Owner Alert & Track Order */}
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center space-x-2 shadow-sm"
            >
              <MessageCircle size={16} />
              <span>Confirm & Receive Updates on WhatsApp</span>
            </a>
          ) : null}

          {ownerAlertUrl ? (
            <a
              href={ownerAlertUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-tea-dark hover:bg-tea-forest text-white font-bold text-xs transition flex items-center space-x-2 shadow-sm border border-tea-gold/30"
            >
              <Sparkles size={15} className="text-tea-gold" />
              <span>Instant Store Owner Dispatch Alert</span>
            </a>
          ) : null}

          <Link
            href={`/track-order?id=${order?.orderId || orderId}`}
            className="px-6 py-3 rounded-full gold-gradient-bg text-tea-dark font-bold text-xs transition flex items-center space-x-2 shadow-sm"
          >
            <Truck size={16} />
            <span>Track Live Delivery Status</span>
          </Link>
        </div>
      </div>

      {/* Order Summary & Delivery Address Details */}
      {order && (
        <div className="bg-white rounded-3xl border border-tea-sage/20 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <span className="text-[10px] text-gray-400 uppercase font-bold block">Order Reference</span>
              <span className="font-mono font-bold text-base text-tea-dark">#{order.orderId}</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-400 uppercase font-bold block">Payment Mode</span>
              <span className="font-bold text-xs text-tea-forest">
                {order.paymentMethod} ({order.isPaid ? 'Paid' : 'Pending'})
              </span>
            </div>
            <div>
              <span className="text-[10px] text-gray-400 uppercase font-bold block">Estimated Arrival</span>
              <span className="font-bold text-xs text-tea-dark">
                {order.estimatedDelivery || '2 - 4 Business Days'}
              </span>
            </div>
            <button
              onClick={handlePrint}
              className="text-xs text-gray-500 hover:text-tea-forest flex items-center space-x-1 border border-gray-200 px-3 py-1.5 rounded-lg"
            >
              <Printer size={13} />
              <span>Print Receipt</span>
            </button>
          </div>

          {/* Items Table */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-tea-dark uppercase tracking-wider">
              Ordered Items
            </h4>
            <div className="divide-y divide-gray-100 text-xs">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-tea-dark">{item.name}</p>
                      <span className="text-[10px] text-gray-500">
                        {item.weight} × {item.quantity}
                      </span>
                    </div>
                  </div>
                  <span className="font-bold text-tea-dark">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Address & Payment Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100 text-xs">
            <div>
              <h4 className="font-bold text-tea-dark uppercase tracking-wider mb-2">
                Shipping Destination:
              </h4>
              <p className="text-gray-700 font-medium">{order.shippingAddress.fullName}</p>
              <p className="text-gray-500">{order.shippingAddress.street}</p>
              {order.shippingAddress.landmark && (
                <p className="text-gray-500">Landmark: {order.shippingAddress.landmark}</p>
              )}
              <p className="text-gray-500">
                {order.shippingAddress.city}, {order.shippingAddress.state} -{' '}
                {order.shippingAddress.pincode}
              </p>
              <p className="text-tea-forest font-semibold mt-1">
                Phone: {order.shippingAddress.phone}
              </p>
            </div>

            <div className="space-y-1.5 text-right sm:text-right">
              <h4 className="font-bold text-tea-dark uppercase tracking-wider mb-2">
                Payment Breakdown:
              </h4>
              <div className="flex justify-between">
                <span className="text-gray-500">Items Total:</span>
                <span className="font-semibold text-tea-dark">₹{order.itemsPrice}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Savings:</span>
                  <span>-₹{order.discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Express Delivery:</span>
                <span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-tea-dark border-t border-gray-100 pt-2">
                <span>Grand Total:</span>
                <span className="text-tea-forest text-base">₹{order.totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Back to Home CTA */}
      <div className="text-center pt-4">
        <Link
          href="/"
          className="text-xs font-bold text-tea-forest hover:underline flex items-center justify-center space-x-1"
        >
          <span>← Back to Tiranga Storefront</span>
        </Link>
      </div>
    </div>
  );
}
