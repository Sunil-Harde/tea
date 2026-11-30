import React from 'react';

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6 text-xs text-gray-600 leading-relaxed">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-tea-dark">Shipping & Delivery Policy</h1>
        <p className="text-[11px] text-gray-400 mt-1">Reliable Pan-India Delivery</p>
      </div>

      <h3 className="text-sm font-bold text-tea-dark pt-2">1. Dispatch Timeline</h3>
      <p>
        All orders placed before 3:00 PM IST on business days are sealed, packed, and dispatched within 24 hours from our climate-controlled fulfillment hub.
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">2. Estimated Delivery Durations</h3>
      <ul className="list-disc pl-5 space-y-1">
        <li><strong>Tier 1 Metro Cities (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Kolkata, Pune):</strong> 2 to 3 Business Days</li>
        <li><strong>Rest of India (Tier 2 & 3 Cities):</strong> 3 to 5 Business Days</li>
        <li><strong>Hilly / Remote North East Regions:</strong> 5 to 7 Business Days</li>
      </ul>

      <h3 className="text-sm font-bold text-tea-dark pt-2">3. Shipping Rates</h3>
      <p>
        All orders with a cart subtotal of <strong>₹499 or higher</strong> enjoy <strong>100% FREE Express Shipping</strong>. Orders below this threshold incur a nominal standard delivery charge of ₹49.
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">4. Live Tracking</h3>
      <p>
        Upon handover to our logistics partners (BlueDart, Delhivery, or Xpressbees), you will receive an automated SMS and WhatsApp containing your AWB number and a direct live-tracking link.
      </p>
    </div>
  );
}
