'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Phone, Mail, Lock, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.phone || !formData.password) {
      setError('Please provide name, phone number, and a password');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const res = await register(
      formData.name,
      formData.phone,
      formData.email || undefined,
      formData.password
    );
    setLoading(false);

    if (res.success) {
      router.push('/account');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-3 sm:px-4 py-8 sm:py-16 space-y-5 sm:space-y-6">
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <Logo size="lg" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-tea-dark dark:text-dark-text">
          Create Your Patron Account
        </h1>
        <p className="text-xs text-gray-500 dark:text-dark-muted">
          Join our botanical wellness circle and receive 10% off your first order.
        </p>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-8 shadow-luxury space-y-5">
        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-medium flex items-center space-x-2">
            <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-gray-700 dark:text-dark-text font-semibold mb-1">Full Name *</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ananya Sharma"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-dark-text font-semibold mb-1">
              Mobile Phone Number (for OTP & Tracking) *
            </label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 8390092632"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-dark-text font-semibold mb-1">
              Email Address (for invoices & club perks)
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. ananya@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-dark-text font-semibold mb-1">Create Password *</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="At least 6 characters"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition disabled:opacity-50 min-h-[44px]"
            >
              {loading ? 'Creating Account...' : 'Register & Join Tea Club'}
            </button>
          </div>
        </form>
      </div>

      <div className="text-center text-xs text-gray-500 dark:text-dark-muted">
        Already have an account?{' '}
        <Link href="/auth/login" className="text-tea-forest dark:text-emerald-400 font-bold hover:underline">
          Sign In Here
        </Link>
      </div>
    </div>
  );
}
