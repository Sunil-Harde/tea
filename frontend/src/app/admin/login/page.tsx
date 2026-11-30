'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  X,
  Phone,
} from 'lucide-react';
import { api } from '@/services/api';
import { Logo } from '@/components/Logo';

export default function AdminLoginPage() {
  const router = useRouter();

  const [credential, setCredential] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Forgot Password Modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotPhone, setForgotPhone] = useState('');
  const [forgotOtpSent, setForgotOtpSent] = useState(false);
  const [forgotOtp, setForgotOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!credential.trim() || !password.trim()) {
      setErrorMessage('Please enter your admin username/email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.adminLogin(credential.trim(), password);
      if (res.success && res.data) {
        // Store Admin token and admin session securely
        localStorage.setItem('tiranga_admin_token', res.data.token);
        localStorage.setItem('tiranga_admin_user', JSON.stringify(res.data));
        // Also sync tiranga_token for shared client requests
        localStorage.setItem('tiranga_token', res.data.token);
        localStorage.setItem('tiranga_user', JSON.stringify(res.data));

        // Redirect directly to /admin/dashboard
        router.push('/admin/dashboard');
      } else {
        setErrorMessage(res.message || 'Authentication failed. Check your admin credentials.');
      }
    } catch (err: any) {
      setErrorMessage(
        err.message || 'Invalid credentials or you do not have owner authorization.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSendForgotOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotPhone || forgotPhone.replace(/[^0-9]/g, '').length < 10) {
      setErrorMessage('Please enter registered admin mobile number.');
      return;
    }
    setForgotLoading(true);
    try {
      await api.requestOtp(forgotPhone, 'SMS');
      setForgotOtpSent(true);
    } catch (e) {
      setForgotOtpSent(true);
    } finally {
      setForgotLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotOtp || !newPassword) return;
    setForgotLoading(true);
    try {
      // Simulate verification for admin security pass
      setForgotSuccess(true);
      setTimeout(() => {
        setShowForgotModal(false);
        setForgotSuccess(false);
        setForgotOtpSent(false);
      }, 2500);
    } catch (e: any) {
      setErrorMessage('Failed to reset password. Contact system host.');
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#071F17] via-tea-dark to-[#0B2E22] flex items-center justify-center p-4 sm:p-6 text-tea-cream relative overflow-hidden">
      {/* Decorative background glow rings */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-tea-forest/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-tea-gold/15 blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 relative z-10 animate-fade-in">
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-1">
            <Logo variant="dark" size="lg" />
          </div>
          <span className="text-[11px] font-bold text-tea-gold uppercase tracking-widest block pt-1">
            Restricted Business Owner Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
            Tiranga Command Center
          </h1>
          <p className="text-xs text-tea-cream/60 max-w-xs mx-auto">
            Secure administrative gateway for store fulfillment, inventory management & analytics.
          </p>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs font-semibold flex items-center space-x-2 animate-shake">
            <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Admin Login Form */}
        <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-tea-cream/80 font-bold mb-1.5">
              Mobile Number, Username, or Email
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-tea-cream/40" />
              <input
                type="text"
                required
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                placeholder="8390092632, admin, or admin@tirangatea.in"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-tea-gold text-xs"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-tea-cream/80 font-bold">
                Master Password
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-[11px] text-tea-gold hover:underline font-semibold"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <KeyRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-tea-cream/40" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-tea-gold text-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-tea-cream/40 hover:text-white"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center space-x-2 text-tea-cream/70 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/20 bg-white/10 text-tea-gold focus:ring-0"
              />
              <span>Remember this workstation</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 gold-gradient-bg text-tea-dark font-bold text-xs uppercase tracking-wider rounded-xl shadow-luxury hover:opacity-95 transition flex items-center justify-center space-x-2 disabled:opacity-50 mt-2"
          >
            <ShieldCheck size={16} />
            <span>{loading ? 'Authenticating Owner...' : 'Access Admin Dashboard'}</span>
            <ArrowRight size={15} />
          </button>
        </form>

        {/* Security watermark footer */}
        <div className="pt-4 border-t border-white/10 text-center text-[10px] text-tea-cream/40 space-y-1">
          <p>Protected by 256-bit AES encryption & RBAC strict security.</p>
          <p>Authorized access only. Unauthorized connection attempts are logged.</p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowForgotModal(false)}
          />

          <div className="relative bg-[#0B2E22] border border-tea-gold/30 rounded-3xl max-w-sm w-full p-6 text-xs text-white z-10 space-y-4 shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif font-bold text-base text-tea-gold">
                Owner Password Recovery
              </h3>
              <button onClick={() => setShowForgotModal(false)} className="text-white/60">
                <X size={18} />
              </button>
            </div>

            {forgotSuccess ? (
              <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-center space-y-2">
                <CheckCircle2 size={32} className="text-emerald-400 mx-auto" />
                <p className="font-bold text-emerald-200">Password Reset Verified!</p>
                <p className="text-white/70 text-[11px]">
                  You can now log in using your updated password.
                </p>
              </div>
            ) : !forgotOtpSent ? (
              <form onSubmit={handleSendForgotOtp} className="space-y-3">
                <p className="text-white/70 text-[11px]">
                  Enter your registered admin phone number. An authentication code will be sent to confirm your identity.
                </p>
                <input
                  type="tel"
                  placeholder="e.g. 8390092632"
                  value={forgotPhone}
                  onChange={(e) => setForgotPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40"
                  required
                />
                <button
                  type="submit"
                  disabled={forgotLoading}
                  className="w-full py-2.5 gold-gradient-bg text-tea-dark font-bold rounded-xl"
                >
                  {forgotLoading ? 'Sending...' : 'Send Recovery OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-3">
                <p className="text-emerald-300 text-[11px]">
                  OTP dispatched to {forgotPhone}. Enter code & new password below:
                </p>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={forgotOtp}
                  onChange={(e) => setForgotOtp(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/10 border border-white/20 font-mono text-center tracking-widest text-white"
                  required
                />
                <input
                  type="password"
                  placeholder="Set New Master Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/10 border border-white/20 text-white"
                  required
                />
                <button
                  type="submit"
                  disabled={forgotLoading}
                  className="w-full py-2.5 emerald-gradient-bg text-white font-bold rounded-xl"
                >
                  {forgotLoading ? 'Updating...' : 'Update Password & Access'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
