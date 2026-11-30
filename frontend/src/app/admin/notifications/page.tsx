'use client';

import React, { useState } from 'react';
import {
  Bell,
  MessageCircle,
  Smartphone,
  CheckCircle2,
  Send,
  Sparkles,
  Phone,
} from 'lucide-react';

export default function AdminNotificationsPage() {
  const [testPhone, setTestPhone] = useState('8390092632');
  const [testSent, setTestSent] = useState(false);
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'sms'>('whatsapp');

  const templates = [
    {
      id: 'order_confirmed',
      title: 'Order Confirmed & Placed',
      channel: 'WhatsApp & SMS',
      text: 'Namaste [PatronName]! Your Tiranga Tea order #[OrderId] for ₹[Amount] has been confirmed. Our team is handcrafting your healthy tea & snacks near Rankala, Kolhapur.',
    },
    {
      id: 'dispatched',
      title: 'Out for Delivery / Shipped',
      channel: 'WhatsApp & SMS',
      text: 'Great news [PatronName]! Your fresh consignment #[OrderId] is out for delivery. Estimated arrival today. Track status anytime at: tirangatea.com/track',
    },
    {
      id: 'payment_reminder',
      title: 'Payment Reminder (COD / UPI)',
      channel: 'WhatsApp',
      text: 'Namaste [PatronName]! Friendly update regarding order #[OrderId]. Remaining balance of ₹[Balance] can be paid via UPI or cash upon delivery.',
    },
  ];

  const handleTestDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    setTestSent(true);
    setTimeout(() => setTestSent(false), 3500);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
          WhatsApp & SMS Notification Automations
        </h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Configure real-time automated dispatch triggers, template messaging, and customer notification logs.
        </p>
      </div>

      {/* Test Dispatch Sandbox */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
          <Sparkles size={18} className="text-amber-500" />
          <h3 className="font-serif font-bold text-base text-stone-900">
            Send Test Notification Sandbox
          </h3>
        </div>

        {testSent && (
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center space-x-2 animate-slide-up">
            <CheckCircle2 size={16} className="text-emerald-600" />
            <span>Test notification triggered successfully to +91 {testPhone}!</span>
          </div>
        )}

        <form onSubmit={handleTestDispatch} className="flex flex-col sm:flex-row gap-3 text-xs">
          <div className="relative flex-1">
            <Phone size={14} className="absolute left-3 top-3.5 text-stone-400" />
            <input
              type="text"
              value={testPhone}
              onChange={(e) => setTestPhone(e.target.value)}
              placeholder="Enter 10-digit mobile number"
              className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono text-xs"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-xl shadow-xs transition flex items-center justify-center space-x-1.5"
          >
            <Send size={14} />
            <span>Send Test Alert</span>
          </button>
        </form>
      </div>

      {/* Active Message Templates */}
      <div className="space-y-4">
        <h3 className="font-serif font-bold text-base text-stone-900">
          Automated Dispatch Templates
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageCircle size={16} className="text-emerald-600" />
                  <span className="font-bold text-stone-900 text-sm">{tpl.title}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                  {tpl.channel}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100 text-stone-700 font-mono text-[11px] leading-relaxed">
                {tpl.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
