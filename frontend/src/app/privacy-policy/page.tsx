import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6 text-xs text-gray-600 leading-relaxed">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-tea-dark">Privacy Policy</h1>
        <p className="text-[11px] text-gray-400 mt-1">Last Updated: November 2026</p>
      </div>

      <p>
        Welcome to <strong>Tiranga Tea & Healthy Snacks</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We respect the sanctity of your personal data and are dedicated to safeguarding your privacy in compliance with Indian Information Technology regulations and global privacy standards.
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">1. Information We Collect</h3>
      <p>
        When you purchase our whole-leaf teas, roasted snacks, or register an account, we collect your name, mobile phone number, email address, physical shipping address, and order history. We use this exclusively to process shipments, send SMS and WhatsApp order milestone updates, and ensure customer support.
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">2. Payment Security</h3>
      <p>
        We do not store your credit card, debit card, or netbanking credentials on our servers. All digital transactions are processed through RBI-authorized payment aggregators (such as Razorpay and UPI providers) using industry-standard 256-bit SSL encryption.
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">3. WhatsApp and SMS Communications</h3>
      <p>
        By providing your mobile number at checkout or OTP login, you authorize us to send transactional alerts regarding consignment dispatch, live tracking links, and customer service replies. You may opt out of promotional broadcasts at any time by replying &quot;STOP.&quot;
      </p>

      <h3 className="text-sm font-bold text-tea-dark pt-2">4. Contact Information</h3>
      <p>
        If you have questions regarding your data, email us at <strong className="text-tea-forest">privacy@tirangatea.com</strong>, write to us at <strong>Near Rankala, Kolhapur, Maharashtra, India</strong>, or call <strong className="text-tea-forest">+91 8390092632 / +91 8788061690</strong>.
      </p>
    </div>
  );
}
