'use client';

import React from 'react';
import { CreditCard, QrCode, Banknote, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface PaymentMethodsProps {
  selectedMethod: string;
  onSelect: (method: 'Razorpay' | 'UPI' | 'GPay' | 'PhonePe' | 'Paytm' | 'COD') => void;
  upiTxnId?: string;
  onUpiTxnChange?: (id: string) => void;
}

export const PaymentMethods: React.FC<PaymentMethodsProps> = ({
  selectedMethod,
  onSelect,
  upiTxnId,
  onUpiTxnChange,
}) => {
  const methods = [
    {
      id: 'Razorpay',
      name: 'Razorpay Gateway',
      subtitle: 'Credit / Debit Card, Netbanking, Cred, & Wallets',
      badge: 'Recommended',
      icon: CreditCard,
      accent: 'border-tea-gold bg-amber-50/40',
    },
    {
      id: 'GPay',
      name: 'Google Pay',
      subtitle: 'Instant 1-tap checkout via Google Pay UPI',
      icon: QrCode,
      accent: 'border-blue-400 bg-blue-50/40',
    },
    {
      id: 'PhonePe',
      name: 'PhonePe UPI',
      subtitle: 'Pay directly via your linked PhonePe account',
      icon: QrCode,
      accent: 'border-purple-400 bg-purple-50/40',
    },
    {
      id: 'Paytm',
      name: 'Paytm Wallet & UPI',
      subtitle: 'Fast payments using Paytm UPI / Wallet',
      icon: QrCode,
      accent: 'border-sky-400 bg-sky-50/40',
    },
    {
      id: 'COD',
      name: 'Cash on Delivery (COD)',
      subtitle: 'Pay in cash or UPI when your fresh tea package arrives',
      icon: Banknote,
      accent: 'border-emerald-500 bg-emerald-50/40',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-tea-dark dark:text-dark-text uppercase tracking-wider">
          Select Payment Method
        </h4>
        <div className="flex items-center space-x-1 text-[11px] text-tea-forest dark:text-emerald-400 font-semibold">
          <ShieldCheck size={14} className="text-tea-gold" />
          <span>256-Bit SSL Encrypted</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {methods.map((m) => {
          const Icon = m.icon;
          const isSelected = selectedMethod === m.id;

          return (
            <div
              key={m.id}
              onClick={() => onSelect(m.id as any)}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all relative min-h-[44px] ${
                isSelected
                  ? 'border-tea-forest dark:border-emerald-500 bg-tea-mint/40 dark:bg-emerald-950/40 shadow-sm'
                  : 'border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card hover:border-tea-sage/40 dark:hover:border-slate-600'
              }`}
            >
              {m.badge && (
                <span className="absolute top-2 right-2 text-[9px] font-bold bg-tea-gold text-tea-dark px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {m.badge}
                </span>
              )}

              <div className="flex items-start space-x-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isSelected
                      ? 'emerald-gradient-bg text-tea-goldLight'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400'
                  }`}
                >
                  <Icon size={18} />
                </div>

                <div className="flex-1 pr-6">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs font-bold text-tea-dark dark:text-dark-text">{m.name}</span>
                    {isSelected && (
                      <CheckCircle2 size={13} className="text-tea-forest dark:text-emerald-400" />
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-dark-muted mt-0.5 leading-snug">
                    {m.subtitle}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* UPI Transaction ID Input (when GPay, PhonePe, Paytm, or UPI selected directly) */}
      {(selectedMethod === 'GPay' ||
        selectedMethod === 'PhonePe' ||
        selectedMethod === 'Paytm' ||
        selectedMethod === 'UPI') && (
        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-200/80 dark:border-amber-700/50 space-y-2 animate-slide-up text-xs">
          <div className="flex items-center space-x-2 text-amber-900 dark:text-amber-300 font-semibold">
            <QrCode size={16} className="text-tea-gold" />
            <span>Pay directly to Store UPI ID: <strong className="font-mono text-tea-forest dark:text-emerald-400">tirangatea@icici</strong></span>
          </div>
          <p className="text-[11px] text-amber-800 dark:text-amber-200/80">
            Open your {selectedMethod} app, transfer the order amount, and enter the 12-digit UPI Reference / UTR number below for instant verification:
          </p>
          <input
            type="text"
            value={upiTxnId || ''}
            onChange={(e) => onUpiTxnChange && onUpiTxnChange(e.target.value)}
            placeholder="Enter 12-digit UPI UTR / Reference ID (e.g. 402819284012)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-slate-700 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-tea-forest dark:text-white min-h-[44px]"
          />
        </div>
      )}
    </div>
  );
};
