import React from 'react';

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6 text-xs text-gray-600 leading-relaxed">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-tea-dark">Cancellation & Refund Policy</h1>
        <p className="text-[11px] text-gray-400 mt-1">Hassle-Free Customer Assurance</p>
      </div>

      <h3 className="text-sm font-bold text-tea-dark pt-2">1. Freshness & Damage Guarantee</h3>
      <p>
        If your package arrives with damaged gold foil seals, or if any tin is crushed during transit, please WhatsApp us a photo within 48 hours of delivery at <strong>+91 8390092632</strong>. We will immediately ship an express replacement at zero cost or issue a 100% full refund.
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">2. Cancellations</h3>
      <p>
        Orders may be cancelled freely before dispatch. Once dispatched and handed over to air couriers, orders cannot be cancelled mid-transit.
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">3. Refund Processing</h3>
      <p>
        Approved refunds are processed back to the original payment source (UPI, Card, or Netbanking) within 3 to 5 business days via Razorpay / Banking gateways. For COD orders, refunds are credited directly to your preferred UPI ID or Bank account upon confirmation.
      </p>
    </div>
  );
}
