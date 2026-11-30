'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Settings,
  Save,
  Truck,
  MessageCircle,
  Smartphone,
  Globe,
  Sparkles,
  Check,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Store,
} from 'lucide-react';
import { api } from '@/services/api';

function SettingsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTab = searchParams.get('tab') || 'website';
  const [activeTab, setActiveTab] = useState<'website' | 'whatsapp' | 'sms'>(
    initialTab === 'whatsapp' ? 'whatsapp' : initialTab === 'sms' ? 'sms' : 'website'
  );

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'whatsapp') setActiveTab('whatsapp');
    else if (tabParam === 'sms') setActiveTab('sms');
    else if (tabParam === 'website') setActiveTab('website');
  }, [searchParams]);

  const handleTabChange = (tab: 'website' | 'whatsapp' | 'sms') => {
    setActiveTab(tab);
    router.push(`/admin/settings?tab=${tab}`);
  };

  const [formData, setFormData] = useState({
    storeName: 'Tiranga Tea & Healthy Snacks',
    tagline: 'Pure Mountain Leaves & Wholesome Farm Goodness',
    supportPhone: '+91 8390092632, +91 8788061690',
    supportEmail: 'care@tirangatea.com',
    whatsappNumber: '+918390092632',
    deliveryFee: 49,
    freeDeliveryThreshold: 499,
    taxRatePercentage: 5,
    bannerNotice: '✨ Free Express Delivery on orders above ₹499 | Handcrafted in Kolhapur ✨',
    storeAddress: 'Near Rankala, Kolhapur, Maharashtra, India',
    isSmsEnabled: true,
    isWhatsAppEnabled: true,
    razorpayEnabled: true,
    codEnabled: true,
    upiEnabled: true,
    whatsappOrderTemplate: 'Namaste! I would like to order fresh healthy tea & snacks from Tiranga Tea.',
    smsSenderId: 'TRNTEA',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.getSettings();
        if (res.success && res.data) {
          setFormData((prev) => ({ ...prev, ...res.data }));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    try {
      const res = await api.updateSettings(formData);
      if (res.success) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3500);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
          Store Configuration & Integrations
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          Manage your website logistics, WhatsApp automated concierge, and SMS OTP verification settings.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200 gap-2">
        <button
          onClick={() => handleTabChange('website')}
          className={`flex items-center space-x-2 px-5 py-3 text-xs font-bold border-b-2 transition ${
            activeTab === 'website'
              ? 'border-amber-600 text-amber-700 bg-amber-50/50'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Globe size={16} />
          <span>Website Settings</span>
        </button>

        <button
          onClick={() => handleTabChange('whatsapp')}
          className={`flex items-center space-x-2 px-5 py-3 text-xs font-bold border-b-2 transition ${
            activeTab === 'whatsapp'
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <MessageCircle size={16} />
          <span>WhatsApp Settings</span>
        </button>

        <button
          onClick={() => handleTabChange('sms')}
          className={`flex items-center space-x-2 px-5 py-3 text-xs font-bold border-b-2 transition ${
            activeTab === 'sms'
              ? 'border-blue-600 text-blue-700 bg-blue-50/50'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Smartphone size={16} />
          <span>SMS Settings</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center space-x-2 animate-slide-up shadow-sm">
          <Check size={16} className="text-emerald-600" />
          <span>Settings successfully updated across the storefront and active servers!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* TAB 1: WEBSITE SETTINGS */}
        {activeTab === 'website' && (
          <div className="space-y-5">
            {/* Store Information */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <Store size={18} className="text-amber-600" />
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Store Identity & Address
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={formData.storeName}
                    onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Brand Tagline</label>
                  <input
                    type="text"
                    value={formData.tagline}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Physical Store Address</label>
                <input
                  type="text"
                  value={formData.storeAddress}
                  onChange={(e) => setFormData({ ...formData, storeAddress: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Contact Phone Numbers</label>
                  <input
                    type="text"
                    value={formData.supportPhone}
                    onChange={(e) => setFormData({ ...formData, supportPhone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Support Email</label>
                  <input
                    type="email"
                    value={formData.supportEmail}
                    onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Logistics */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <Truck size={18} className="text-amber-600" />
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Delivery Logistics & Shipping Fee
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">
                    Standard Express Delivery Fee (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.deliveryFee}
                    onChange={(e) => setFormData({ ...formData, deliveryFee: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                  <span className="text-[10px] text-stone-400 mt-1 block">
                    Charged when cart subtotal is below the free delivery minimum
                  </span>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">
                    Free Express Delivery Cart Threshold (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.freeDeliveryThreshold}
                    onChange={(e) =>
                      setFormData({ ...formData, freeDeliveryThreshold: Number(e.target.value) })
                    }
                    className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                  <span className="text-[10px] text-stone-400 mt-1 block">
                    Orders at or above ₹{formData.freeDeliveryThreshold} enjoy 100% free delivery
                  </span>
                </div>
              </div>
            </div>

            {/* Announcement Banner */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <Sparkles size={18} className="text-amber-500" />
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Storefront Top Header Announcement
                </h3>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Banner Announcement Notice</label>
                <input
                  type="text"
                  value={formData.bannerNotice}
                  onChange={(e) => setFormData({ ...formData, bannerNotice: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WHATSAPP SETTINGS */}
        {activeTab === 'whatsapp' && (
          <div className="space-y-5">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <MessageCircle size={18} className="text-emerald-600" />
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Official WhatsApp Concierge Integration
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                <p className="font-bold">WhatsApp Business Redirection Number: +91 8390092632</p>
                <p className="text-[11px] text-emerald-700 mt-1">
                  Every floating chat bubble, &apos;Order on WhatsApp&apos; action, and instant dispatch notice routes to this active business number.
                </p>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">
                  Official WhatsApp Number (E.164 Format) *
                </label>
                <input
                  type="text"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  placeholder="+918390092632"
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">
                  Default Customer Inbound Message
                </label>
                <textarea
                  rows={3}
                  value={formData.whatsappOrderTemplate}
                  onChange={(e) => setFormData({ ...formData, whatsappOrderTemplate: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <span className="text-[10px] text-stone-400 mt-1 block">
                  Prefilled text when a patron clicks the floating WhatsApp support badge
                </span>
              </div>

              <div className="pt-2">
                <label className="flex items-center space-x-2 cursor-pointer font-semibold text-stone-700">
                  <input
                    type="checkbox"
                    checked={formData.isWhatsAppEnabled}
                    onChange={(e) => setFormData({ ...formData, isWhatsAppEnabled: e.target.checked })}
                    className="accent-emerald-600 w-4 h-4"
                  />
                  <span>Enable 1-Click WhatsApp Ordering & Concierge Floating Widget</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SMS SETTINGS */}
        {activeTab === 'sms' && (
          <div className="space-y-5">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <Smartphone size={18} className="text-blue-600" />
                <h3 className="font-serif font-bold text-base text-stone-900">
                  SMS Gateway & OTP Authentication
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs">
                <p className="font-bold">Indian Telecom DLT Registered Sender ID: TRNTEA</p>
                <p className="text-[11px] text-blue-700 mt-1">
                  Powering frictionless passwordless mobile login, OTP checkout verification, and automated shipping alerts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">SMS Sender Header (DLT)</label>
                  <input
                    type="text"
                    value={formData.smsSenderId}
                    onChange={(e) => setFormData({ ...formData, smsSenderId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">OTP Validity Duration</label>
                  <input
                    type="text"
                    disabled
                    value="10 Minutes (600 seconds)"
                    className="w-full p-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-500"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center space-x-2 cursor-pointer font-semibold text-stone-700">
                  <input
                    type="checkbox"
                    checked={formData.isSmsEnabled}
                    onChange={(e) => setFormData({ ...formData, isSmsEnabled: e.target.checked })}
                    className="accent-blue-600 w-4 h-4"
                  />
                  <span>Enable SMS OTP Fast Login for Mobile Numbers</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          disabled={saving}
          className="px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition disabled:opacity-50 flex items-center space-x-2"
        >
          <Save size={16} />
          <span>{saving ? 'Updating Configuration...' : 'Save Configuration'}</span>
        </button>
      </form>
    </div>
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-stone-500">Loading store settings...</div>}>
      <SettingsContent />
    </Suspense>
  );
}
