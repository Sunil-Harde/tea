'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  User,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  Key,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminProfilePage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    if (newPassword.length < 6) {
      setIsError(true);
      setMessage('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setIsError(true);
      setMessage('New password and confirmation do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.updateProfile({ password: newPassword });
      if (res.success) {
        setIsError(false);
        setMessage('Admin password updated successfully! Please use your new password next time you sign in.');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setIsError(true);
        setMessage(res.message || 'Failed to update password.');
      }
    } catch (err: any) {
      setIsError(true);
      setMessage(err.message || 'Failed to update admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
          Store Owner Profile & Security
        </h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Manage your verified administrator credentials, contact information, and master security passkeys.
        </p>
      </div>

      {/* Owner Identity Card */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
          <ShieldCheck size={20} className="text-amber-600" />
          <h3 className="font-serif font-bold text-base text-stone-900">
            Active Administrator Credentials
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-100 space-y-1">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
              Admin Username
            </span>
            <div className="flex items-center space-x-2 font-mono font-bold text-stone-900 text-sm">
              <User size={15} className="text-amber-600" />
              <span>admin</span>
            </div>
            <span className="text-[10px] text-stone-400 block">Primary owner login identifier</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-100 space-y-1">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
              Registered Owner Email
            </span>
            <div className="flex items-center space-x-2 font-mono font-bold text-stone-900 text-sm">
              <Mail size={15} className="text-amber-600" />
              <span>admin@tirangatea.com</span>
            </div>
            <span className="text-[10px] text-stone-400 block">Master alerts and invoice recipient</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-100 space-y-1">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
              Verified Mobile Number
            </span>
            <div className="flex items-center space-x-2 font-mono font-bold text-stone-900 text-sm">
              <Phone size={15} className="text-amber-600" />
              <span>+91 8390092632</span>
            </div>
            <span className="text-[10px] text-stone-400 block">Linked for SMS/WhatsApp OTP password recovery</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-100 space-y-1">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
              Administrative Role
            </span>
            <div className="flex items-center space-x-2 font-mono font-bold text-emerald-800 text-sm">
              <Key size={15} className="text-emerald-600" />
              <span>Super Administrator & Store Owner</span>
            </div>
            <span className="text-[10px] text-stone-400 block">Unrestricted access to all 16 command modules</span>
          </div>
        </div>
      </div>

      {/* Change Password Form */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
          <Lock size={18} className="text-amber-600" />
          <h3 className="font-serif font-bold text-base text-stone-900">
            Change Master Admin Password
          </h3>
        </div>

        {message && (
          <div
            className={`p-4 rounded-2xl border text-xs font-bold flex items-center space-x-2 animate-slide-up ${
              isError
                ? 'bg-red-50 text-red-800 border-red-200'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}
          >
            {isError ? (
              <AlertCircle size={16} className="text-red-600 shrink-0" />
            ) : (
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            )}
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleUpdatePassword} className="space-y-4 text-xs">
          <div>
            <label className="block text-stone-700 font-bold mb-1">
              New Admin Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter minimum 6 characters"
              required
              className="w-full sm:w-96 p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-stone-700 font-bold mb-1">
              Confirm New Admin Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              required
              className="w-full sm:w-96 p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-xl shadow-xs transition disabled:opacity-50"
          >
            {loading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
