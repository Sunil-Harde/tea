'use client';

import React from 'react';
import {
  CheckCircle2,
  Clock,
  Package,
  Truck,
  MapPin,
  CheckCheck,
  AlertCircle,
} from 'lucide-react';
import { StatusTimeline } from '@/types';

interface OrderTimelineProps {
  currentStatus: string;
  timeline?: StatusTimeline[];
  estimatedDelivery?: string;
  courierName?: string;
  trackingNumber?: string;
}

const STEPS = [
  { key: 'Confirmed', label: 'Order Confirmed', icon: CheckCircle2, desc: 'Verified and queued for blending' },
  { key: 'Packed', label: 'Artisan Packaged', icon: Package, desc: 'Aroma-sealed in airtight gold tins' },
  { key: 'Shipped', label: 'Dispatched', icon: Truck, desc: 'Handed over to courier partner' },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: MapPin, desc: 'Arriving at your doorstep today' },
  { key: 'Delivered', label: 'Delivered', icon: CheckCheck, desc: 'Package delivered safely' },
];

export const OrderTimeline: React.FC<OrderTimelineProps> = ({
  currentStatus,
  timeline = [],
  estimatedDelivery,
  courierName,
  trackingNumber,
}) => {
  // If cancelled
  if (currentStatus === 'Cancelled') {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center space-y-2">
        <AlertCircle size={36} className="mx-auto text-red-500" />
        <h4 className="text-base font-bold text-red-800">Order Cancelled</h4>
        <p className="text-xs text-red-600">
          This order was cancelled. Any online payment has been refunded to the original source.
        </p>
      </div>
    );
  }

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'Pending':
      case 'Confirmed':
        return 0;
      case 'Processing':
      case 'Packed':
        return 1;
      case 'Shipped':
        return 2;
      case 'Out for Delivery':
        return 3;
      case 'Delivered':
        return 4;
      default:
        return 0;
    }
  };

  const activeIndex = getStepIndex(currentStatus);

  return (
    <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-8 shadow-sm space-y-6">
      {/* Courier & ETA Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-5">
        <div>
          <span className="text-[10px] uppercase font-bold text-tea-forest dark:text-emerald-400 tracking-wider">
            Delivery Status
          </span>
          <h3 className="text-lg font-serif font-bold text-tea-dark dark:text-dark-text mt-0.5">
            Status: <span className="text-tea-forest dark:text-emerald-400">{currentStatus}</span>
          </h3>
          {estimatedDelivery && (
            <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">
              Estimated Arrival: <strong className="text-tea-dark dark:text-dark-text">{estimatedDelivery}</strong>
            </p>
          )}
        </div>

        {trackingNumber && (
          <div className="bg-tea-mint/50 dark:bg-slate-800 border border-tea-sage/20 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-right">
            <span className="text-[10px] text-gray-500 dark:text-dark-muted block">Courier Partner</span>
            <span className="font-bold text-tea-dark dark:text-dark-text">{courierName || 'BlueDart Express'}</span>
            <span className="block text-[11px] font-mono text-tea-forest dark:text-emerald-400">AWB: {trackingNumber}</span>
          </div>
        )}
      </div>

      {/* Visual Timeline Steps (Desktop & Mobile) */}
      <div className="relative">
        <div className="space-y-8 sm:space-y-0 sm:flex sm:items-start sm:justify-between relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden sm:block absolute top-5 left-8 right-8 h-1 bg-gray-200 dark:bg-slate-700 -z-0">
            <div
              className="bg-tea-forest dark:bg-emerald-500 h-full transition-all duration-700"
              style={{
                width: `${(activeIndex / (STEPS.length - 1)) * 100}%`,
              }}
            />
          </div>

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx <= activeIndex;
            const isCurrent = idx === activeIndex;

            // Find matching timeline record for timestamp
            const timelineRecord = timeline.find((t) =>
              t.status.toLowerCase().includes(step.key.toLowerCase())
            );

            return (
              <div
                key={step.key}
                className="flex sm:flex-col items-start sm:items-center relative z-10 sm:text-center group flex-1"
              >
                {/* Milestone Node */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                    isCompleted
                      ? 'emerald-gradient-bg text-tea-goldLight shadow-gold'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 border border-gray-200 dark:border-slate-700'
                  } ${isCurrent ? 'ring-4 ring-tea-gold/30 dark:ring-emerald-400/40 scale-110' : ''}`}
                >
                  <Icon size={18} />
                </div>

                {/* Step Details */}
                <div className="ml-4 sm:ml-0 sm:mt-3 flex-1">
                  <h4
                    className={`text-xs font-bold ${
                      isCompleted ? 'text-tea-dark dark:text-dark-text' : 'text-gray-400 dark:text-slate-500'
                    }`}
                  >
                    {step.label}
                  </h4>
                  <p className="text-[11px] text-gray-500 dark:text-dark-muted max-w-[130px] sm:mx-auto mt-0.5">
                    {timelineRecord?.comment || step.desc}
                  </p>
                  {timelineRecord && (
                    <span className="text-[10px] text-tea-forest dark:text-emerald-400 font-semibold block mt-1">
                      {new Date(timelineRecord.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                      ,{' '}
                      {new Date(timelineRecord.timestamp).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
