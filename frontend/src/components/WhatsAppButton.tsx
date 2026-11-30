'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, X, Sparkles, Send, Truck, HeartHandshake, Phone } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Hide on admin routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const phone = '918390092632';

  const triggerChat = (msg: string) => {
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    setOpen(false);
  };

  return (
    <div className="fixed bottom-20 lg:bottom-8 right-5 z-40">
      {/* Quick Menu Popover */}
      {open && (
        <div className="mb-3 w-72 sm:w-80 bg-white rounded-3xl shadow-2xl border border-tea-sage/20 p-4 space-y-3 animate-slide-up">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                <MessageCircle size={18} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-tea-dark">Tiranga WhatsApp Concierge</h4>
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Online now (Usually replies in 1 min)</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-gray-700 p-1"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-[11px] text-gray-600 leading-snug">
            Namaste! 🍃 How can our tea experts help you today?
          </p>

          <div className="space-y-1.5">
            <button
              onClick={() =>
                triggerChat(
                  'Hello Tiranga Team! 🍃 I would like recommendations for healthy whole leaf green tea and snacks.'
                )
              }
              className="w-full text-left p-2.5 rounded-xl bg-tea-cream/60 hover:bg-tea-mint transition text-xs font-medium text-tea-dark flex items-center space-x-2"
            >
              <HeartHandshake size={14} className="text-tea-forest flex-shrink-0" />
              <span>Talk to Tea Sommelier</span>
            </button>

            <button
              onClick={() =>
                triggerChat(
                  'Hello! I would like to place an order directly on WhatsApp. Please share your catalog.'
                )
              }
              className="w-full text-left p-2.5 rounded-xl bg-tea-cream/60 hover:bg-tea-mint transition text-xs font-medium text-tea-dark flex items-center space-x-2"
            >
              <Send size={14} className="text-tea-forest flex-shrink-0" />
              <span>Order Directly on WhatsApp</span>
            </button>

            <button
              onClick={() =>
                triggerChat(
                  'Hi Tiranga Support, I want to check my order dispatch status. My order number is: '
                )
              }
              className="w-full text-left p-2.5 rounded-xl bg-tea-cream/60 hover:bg-tea-mint transition text-xs font-medium text-tea-dark flex items-center space-x-2"
            >
              <Truck size={14} className="text-tea-forest flex-shrink-0" />
              <span>Track My Package Status</span>
            </button>

            <a
              href="tel:+918390092632"
              className="w-full text-left p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition text-xs font-bold text-emerald-800 flex items-center space-x-2"
            >
              <Phone size={14} className="text-emerald-700 flex-shrink-0" />
              <span>Call Helpline: +91 8390092632</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="WhatsApp Assistant"
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 text-white flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 relative group"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-400/40 animate-ping -z-10"></span>
        {open ? <X size={24} /> : <MessageCircle size={26} className="fill-white" />}
      </button>
    </div>
  );
};
