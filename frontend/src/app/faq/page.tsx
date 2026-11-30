'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, MessageCircle, Phone, ArrowRight, ShieldCheck, Leaf, Truck } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqCategories = [
    {
      category: 'Artisanal Green Teas',
      items: [
        {
          q: 'What makes Tiranga Whole Leaf Green Tea superior to regular tea bags?',
          a: 'Mass-market commercial tea bags usually contain broken tea dust and fannings that have oxidized and lost their volatile plant essential oils. Tiranga handpicks unbroken tender two leaves and a bud at 6,500ft in the Himalayas. Our gentle unfermented processing retains up to 5x higher levels of cellular antioxidants (EGCG) without any bitter tannin aftertaste.',
        },
        {
          q: 'How should I properly brew Tiranga Himalayan Green Tea?',
          a: 'Bring fresh water to a simmer and let it cool slightly to around 80°C - 85°C (never pour rolling boiling water directly over delicate green tea leaves). Add 1 teaspoon (approx 2.5g) to your cup, steep for 2 to 3 minutes, then strain. Savor the pure golden liquor plain or with a drizzle of raw forest honey.',
        },
        {
          q: 'Can Tiranga Green Tea leaves be re-steeped?',
          a: 'Yes, absolutely! Because our leaves are 100% whole leaf and unbroken, you can steep them a second time for 3 to 4 minutes without bitterness.',
        },
      ],
    },
    {
      category: 'Healthy Snacks & Clean Foods',
      items: [
        {
          q: 'How is the Sprouted Moong Bhel cooked without any oil?',
          a: 'We naturally sprout whole organic green moong and matki for 48 hours to activate living digestive enzymes and maximize bioavailability. We then air-puff and roast them under low-temperature vacuum ovens. It is 100% oil-free, high in protein (14g per pack), crisp, and delightfully seasoned with Himalayan pink salt, onions, tomatoes, and tangy garden herbs.',
        },
        {
          q: 'Are the Peanuts with Jaggery Laddus made with refined sugar or glucose syrup?',
          a: 'Never. Our laddus are handcrafted with only slow-roasted desi peanuts and unrefined sugarcane jaggery (Gul) with a touch of cardamom. Zero white sugar, zero preservatives, and zero palm oil.',
        },
        {
          q: 'What is inside the Brown Bread Peanut Butter Banana Sandwich?',
          a: 'It is made fresh with 100% whole wheat sourdough brown bread, in-house stoneground peanut butter, fresh ripe banana slices, and chia seeds. We never use white bread, processed spreads, or added sugars.',
        },
      ],
    },
    {
      category: 'Orders, Delivery & WhatsApp',
      items: [
        {
          q: 'Can I order directly on WhatsApp without creating an account?',
          a: 'Yes! Simply click any "Order on WhatsApp" button on our website. Your selected tea blends, snacks, and cart total are automatically formatted into a chat message. Our support team will confirm your delivery address and send you a UPI payment link or Cash on Delivery confirmation in seconds.',
        },
        {
          q: 'What are the delivery timelines and shipping charges?',
          a: 'We dispatch all orders via priority express air courier within 24 hours. Metro cities typically receive deliveries within 2-3 business days. All orders above ₹499 enjoy 100% FREE express shipping anywhere in India.',
        },
        {
          q: 'How can I track my order?',
          a: 'You can visit our Track Order page at any time and enter your Order ID (e.g. TRG-84920) and registered phone number to view real-time packaging, courier dispatch, and live delivery updates.',
        },
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs font-bold text-tea-forest uppercase tracking-widest bg-tea-mint px-3.5 py-1 rounded-full">
          <HelpCircle size={14} />
          <span>Support & Guidance</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-tea-dark">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto">
          Everything you need to know about our Himalayan whole leaf teas, 100% oil-free sprouted snacks, brewing rituals, and doorstep delivery.
        </p>
      </div>

      {/* FAQ Accordions by Category */}
      <div className="space-y-10">
        {faqCategories.map((cat, catIdx) => (
          <div key={catIdx} className="space-y-4">
            <h3 className="font-serif font-bold text-lg text-tea-dark border-b border-tea-sage/20 pb-2">
              {cat.category}
            </h3>
            <div className="space-y-3">
              {cat.items.map((item, itemIdx) => {
                const globalIdx = catIdx * 10 + itemIdx;
                const isOpen = openIndex === globalIdx;

                return (
                  <div
                    key={itemIdx}
                    className="bg-white rounded-2xl border border-tea-sage/20 overflow-hidden shadow-xs transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between space-x-4 hover:bg-tea-cream/40 transition"
                    >
                      <span className="text-xs sm:text-sm font-bold text-tea-dark">
                        {item.q}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-tea-forest flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-5 text-xs text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Still Have Questions Box */}
      <div className="bg-gradient-to-r from-tea-mint to-amber-50 rounded-3xl p-8 sm:p-10 border border-tea-gold/30 text-center space-y-4 shadow-sm">
        <h3 className="font-serif font-bold text-xl sm:text-2xl text-tea-dark">
          Still Have Questions or Need Tea Advice?
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
          Our master herbalists and wellness team are here to assist you daily with brewing advice and personalized recommendations.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href="https://wa.me/918390092632"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center space-x-2 shadow-sm"
          >
            <MessageCircle size={15} />
            <span>Chat on WhatsApp (+91 8390092632)</span>
          </a>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-tea-forest hover:bg-tea-deep text-white font-bold text-xs transition flex items-center space-x-2 shadow-sm"
          >
            <Phone size={15} />
            <span>Contact Customer Care</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
