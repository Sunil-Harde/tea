'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Phone,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from 'lucide-react';
import { OTPInput } from '@/components/OTPInput';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { loginWithPassword, requestOtp, verifyOtpLogin } = useAuth();

  const [authMode, setAuthMode] = useState<'otp' | 'password'>('otp');
  const [channel, setChannel] = useState<'SMS' | 'WHATSAPP'>('SMS');

  // OTP Mode State
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [demoCode, setDemoCode] = useState('123456');

  // Password Mode State
  const [credential, setCredential] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Send OTP
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!phone || phone.replace(/[^0-9]/g, '').length < 10) {
      setMessage({ type: 'error', text: 'Please enter a valid 10-digit mobile number' });
      return;
    }

    setLoading(true);
    setMessage(null);
    const res = await requestOtp(phone, channel);
    setLoading(false);

    if (res.success) {
      setOtpSent(true);
      if (res.demoOtp) setDemoCode(res.demoOtp);
      setMessage({ type: 'success', text: res.message });
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (enteredOtp?: string) => {
    const codeToVerify = enteredOtp || otpCode;
    if (codeToVerify.length !== 6) {
      setMessage({ type: 'error', text: 'Please enter the complete 6-digit OTP' });
      return;
    }

    setLoading(true);
    setMessage(null);
    const res = await verifyOtpLogin(phone, codeToVerify, channel);
    setLoading(false);

    if (res.success) {
      router.push('/account');
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  // Password Login
  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!credential || !password) {
      setMessage({ type: 'error', text: 'Please provide phone/email and password' });
      return;
    }

    setLoading(true);
    setMessage(null);
    const res = await loginWithPassword(credential, password);
    setLoading(false);

    if (res.success) {
      router.push('/account');
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  // Fast demo credentials buttons
  const fillDemoAdmin = () => {
    setAuthMode('password');
    setCredential('8390092632');
    setPassword('admin123456');
  };

  const fillDemoCustomer = () => {
    setAuthMode('password');
    setCredential('9898989898');
    setPassword('user123456');
  };

  return (
    <div className="max-w-md mx-auto px-3 sm:px-4 py-8 sm:py-16 space-y-5 sm:space-y-6">
      {/* Brand Icon Header */}
      <div className="text-center space-y-2 flex flex-col items-center">
        <Logo size="lg" />
        <h1 className="text-2xl font-serif font-bold text-tea-dark dark:text-dark-text mt-2">
          Welcome to Tiranga Tea
        </h1>
        <p className="text-xs text-gray-500 dark:text-dark-muted">
          Sign in to access your orders, saved blends, and health rewards.
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-8 shadow-luxury space-y-5">
        {/* Switch Mode Tabs (OTP Login vs Password) */}
        <div className="flex bg-tea-cream/80 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setAuthMode('otp');
              setMessage(null);
            }}
            className={`flex-1 py-2 rounded-lg transition ${
              authMode === 'otp'
                ? 'bg-tea-forest text-white shadow-xs font-bold'
                : 'text-gray-500 dark:text-slate-400 hover:text-tea-dark dark:hover:text-white'
            }`}
          >
            Instant OTP Login
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('password');
              setMessage(null);
            }}
            className={`flex-1 py-2 rounded-lg transition ${
              authMode === 'password'
                ? 'bg-tea-forest text-white shadow-xs font-bold'
                : 'text-gray-500 dark:text-slate-400 hover:text-tea-dark dark:hover:text-white'
            }`}
          >
            Password Login
          </button>
        </div>

        {message && (
          <div
            className={`p-3.5 rounded-xl text-xs font-medium flex items-center space-x-2 ${
              message.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/50'
                : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-700/50'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle size={16} className="text-red-500 dark:text-red-400 flex-shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* 1. OTP Mode Form */}
        {authMode === 'otp' && (
          <div className="space-y-4">
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                {/* Channel Radio (SMS vs WhatsApp) */}
                <div className="flex items-center space-x-4 text-xs">
                  <label className="flex items-center space-x-2 cursor-pointer font-semibold text-gray-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="channel"
                      checked={channel === 'SMS'}
                      onChange={() => setChannel('SMS')}
                      className="accent-tea-forest"
                    />
                    <span>SMS OTP</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer font-semibold text-emerald-700 dark:text-emerald-400">
                    <input
                      type="radio"
                      name="channel"
                      checked={channel === 'WHATSAPP'}
                      onChange={() => setChannel('WHATSAPP')}
                      className="accent-emerald-600"
                    />
                    <span>WhatsApp OTP 💬</span>
                  </label>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700 dark:text-dark-text block">
                    Mobile Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9898989898"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition disabled:opacity-50 min-h-[44px]"
                >
                  {loading ? 'Dispatching OTP...' : `Send ${channel} Verification Code`}
                </button>
              </form>
            ) : (
              <div className="space-y-4 animate-slide-up">
                <div className="text-center space-y-1">
                  <p className="text-xs text-gray-600 dark:text-dark-muted">
                    Enter the 6-digit code sent to <strong className="text-tea-dark dark:text-dark-text">{phone}</strong> via {channel}
                  </p>
                  <button
                    onClick={() => setOtpSent(false)}
                    className="text-[11px] text-tea-forest dark:text-emerald-400 font-semibold hover:underline"
                  >
                    Change Number
                  </button>
                </div>

                <OTPInput
                  value={otpCode}
                  onChange={setOtpCode}
                  onComplete={(c) => handleVerifyOtp(c)}
                  onResend={handleSendOtp}
                  channel={channel}
                  demoOtp={demoCode}
                />

                <button
                  type="button"
                  onClick={() => handleVerifyOtp()}
                  disabled={loading || otpCode.length !== 6}
                  className="w-full py-3 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition disabled:opacity-50 min-h-[44px]"
                >
                  {loading ? 'Verifying...' : 'Verify OTP & Log In'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* 2. Password Mode Form */}
        {authMode === 'password' && (
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700 dark:text-dark-text block">
                Phone Number or Email
              </label>
              <input
                type="text"
                required
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                placeholder="8390092632 or admin@tirangatea.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <label className="font-semibold text-gray-700 dark:text-dark-text">Password</label>
                <button
                  type="button"
                  onClick={() => alert('Please use OTP login to sign in without password!')}
                  className="text-[11px] text-tea-forest dark:text-emerald-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-tea-dark dark:text-dark-text placeholder:text-gray-400 dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-tea-forest min-h-[44px]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 emerald-gradient-bg text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-gold transition disabled:opacity-50 min-h-[44px]"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
        )}

        {/* Demo Fast Autofill Helper Cards */}
        <div className="pt-3 border-t border-gray-100 dark:border-slate-800 space-y-2">
          <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-slate-500 tracking-wider block text-center">
            Instant Test Login Buttons
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="p-2 rounded-xl bg-tea-mint/60 dark:bg-emerald-950/70 border border-tea-sage/20 dark:border-emerald-700/50 text-tea-forest dark:text-emerald-300 text-[11px] font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900 transition text-center min-h-[38px]"
            >
              👑 Fill Admin
            </button>
            <button
              type="button"
              onClick={fillDemoCustomer}
              className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-700/50 text-amber-900 dark:text-amber-300 text-[11px] font-bold hover:bg-amber-100 dark:hover:bg-amber-900 transition text-center min-h-[38px]"
            >
              👤 Fill Customer
            </button>
          </div>
        </div>
      </div>

      {/* Footer Registration Link */}
      <div className="text-center text-xs text-gray-500 dark:text-dark-muted">
        New to Tiranga Tea?{' '}
        <Link href="/auth/register" className="text-tea-forest dark:text-emerald-400 font-bold hover:underline">
          Create an Account
        </Link>
      </div>
    </div>
  );
}
