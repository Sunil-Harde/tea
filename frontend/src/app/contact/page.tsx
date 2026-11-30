'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Order & Blend Query',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-8 sm:space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-tea-forest dark:text-emerald-400 uppercase tracking-widest block">
          We Are Here to Assist
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-tea-dark dark:text-dark-text">
          Connect with Tiranga Tea
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-dark-muted">
          Whether you have questions about steeping our Himalayan green teas, bulk corporate gifting, or checking order dispatch, our tea sommeliers are ready to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4 text-xs">
          {/* WhatsApp Direct Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-600 to-green-600 text-white shadow-lg space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <MessageCircle size={22} className="fill-white" />
            </div>
            <h3 className="font-serif font-bold text-lg">Instant WhatsApp Support</h3>
            <p className="text-white/90 leading-relaxed text-xs">
              Chat directly with our blending team for quick recommendations or ordering assistance.
            </p>
            <a
              href="https://wa.me/918390092632"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white text-emerald-800 font-bold hover:bg-gray-100 transition shadow-sm"
            >
              <span>Message +91 8390092632</span>
            </a>
          </div>

          {/* Details */}
          <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 shadow-sm space-y-4">
            <div className="flex items-start space-x-3.5">
              <div className="w-9 h-9 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Phone size={17} />
              </div>
              <div>
                <h4 className="font-bold text-tea-dark dark:text-dark-text">Customer Care Hotlines</h4>
                <p className="text-gray-700 dark:text-slate-300 mt-0.5 font-medium">
                  <a href="tel:+918390092632" className="hover:text-tea-forest dark:hover:text-emerald-400">+91 8390092632</a> /{' '}
                  <a href="tel:+918788061690" className="hover:text-tea-forest dark:hover:text-emerald-400">+91 8788061690</a>
                </p>
                <span className="text-[10px] text-gray-500 dark:text-dark-muted">Available Mon-Sat, 9:00 AM – 8:00 PM IST</span>
              </div>
            </div>

            <div className="flex items-start space-x-3.5 pt-3 border-t border-gray-100 dark:border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Mail size={17} />
              </div>
              <div>
                <h4 className="font-bold text-tea-dark dark:text-dark-text">Email Inquiries</h4>
                <p className="text-gray-700 dark:text-slate-300 mt-0.5">care@tirangatea.com</p>
                <span className="text-[10px] text-gray-500 dark:text-dark-muted">Avg response time: 2 hours</span>
              </div>
            </div>

            <div className="flex items-start space-x-3.5 pt-3 border-t border-gray-100 dark:border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                <MapPin size={17} />
              </div>
              <div>
                <h4 className="font-bold text-tea-dark dark:text-dark-text">Store & Dispatch Address</h4>
                <p className="text-gray-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                  Near Rankala, Kolhapur,<br />
                  Maharashtra, India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-10 shadow-sm space-y-5">
          <h3 className="font-serif font-bold text-xl text-tea-dark dark:text-dark-text border-b border-gray-100 dark:border-slate-800 pb-3">
            Send a Message
          </h3>

          {submitted ? (
            <div className="p-8 text-center space-y-3 bg-emerald-50 dark:bg-emerald-950/60 rounded-2xl border border-emerald-200 dark:border-emerald-700/50 animate-slide-up">
              <CheckCircle2 size={36} className="text-emerald-600 dark:text-emerald-400 mx-auto" />
              <h4 className="font-serif font-bold text-lg text-emerald-900 dark:text-emerald-200">
                Message Received with Thanks!
              </h4>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 max-w-sm mx-auto">
                One of our senior tea experts will reach out to your email or WhatsApp number shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full text-xs font-semibold"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 dark:text-dark-text font-bold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Verma"
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-tea-forest min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-dark-text font-bold mb-1">Mobile Phone (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 8390092632"
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-tea-forest min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 dark:text-dark-text font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. rahul@example.com"
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-tea-forest min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-dark-text font-bold mb-1">Inquiry Topic</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text focus:outline-none focus:ring-1 focus:ring-tea-forest min-h-[44px]"
                  >
                    <option value="Order & Blend Query">Order & Blend Query</option>
                    <option value="Track Order Assistance">Track Order Assistance</option>
                    <option value="Corporate / Bulk Hampers">Corporate / Bulk Hampers</option>
                    <option value="Retail Partnership">Retail Partnership</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-dark-text font-bold mb-1">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we assist you with our healthy teas & roasted snacks?"
                  className="w-full p-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-tea-forest"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition flex items-center space-x-2 min-h-[44px]"
              >
                <Send size={15} />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Google Map Section - Near Rankala, Kolhapur */}
      <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="font-serif font-bold text-lg text-tea-dark dark:text-dark-text">
              Visit Our Store & Packaging Hub
            </h3>
            <p className="text-xs text-gray-600 dark:text-dark-muted">
              Near Rankala, Kolhapur, Maharashtra, India • Open for tasting & collection
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Rankala+Lake+Kolhapur+Maharashtra"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-tea-mint dark:bg-emerald-950/60 text-tea-forest dark:text-emerald-300 border border-tea-sage/30 dark:border-emerald-700/50 font-bold text-xs hover:bg-emerald-200 dark:hover:bg-emerald-900 transition min-h-[44px]"
          >
            <MapPin size={14} />
            <span>Open in Google Maps</span>
          </a>
        </div>
        <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700">
          <iframe
            title="Tiranga Tea Kolhapur Location"
            src="https://maps.google.com/maps?q=Rankala%20Lake,%20Kolhapur,%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
