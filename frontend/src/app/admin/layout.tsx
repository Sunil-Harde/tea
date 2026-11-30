'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { AdminHeader } from '@/components/AdminHeader';
import { useAuth } from '@/context/AuthContext';
import { ShieldAlert, Lock, ArrowRight } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checkedAdminSession, setCheckedAdminSession] = useState(false);
  const [hasAdminAccess, setHasAdminAccess] = useState(false);

  // If on admin login page, bypass layout chrome completely
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginPage) return;

    if (typeof window !== 'undefined') {
      const adminToken = localStorage.getItem('tiranga_admin_token') || localStorage.getItem('tiranga_token');
      const adminUserStr = localStorage.getItem('tiranga_admin_user') || localStorage.getItem('tiranga_user');

      let isAdminUser = false;
      if (adminUserStr) {
        try {
          const parsed = JSON.parse(adminUserStr);
          if (
            parsed &&
            (parsed.role === 'admin' ||
              parsed.email === 'admin@tirangatea.in' ||
              parsed.email === 'admin@tirangatea.com' ||
              parsed.username === 'admin')
          ) {
            isAdminUser = true;
          }
        } catch (e) {
          console.error(e);
        }
      }

      if (user?.role === 'admin') {
        isAdminUser = true;
      }

      if (adminToken && isAdminUser) {
        setHasAdminAccess(true);
      } else {
        setHasAdminAccess(false);
      }
      setCheckedAdminSession(true);
    }
  }, [user, loading, isLoginPage, pathname]);

  // Bypass for /admin/login
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Authentication in progress
  if (loading || !checkedAdminSession) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-900 text-stone-200 text-xs font-mono space-y-3">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p>Verifying Owner Credentials & Admin Gateway...</p>
      </div>
    );
  }

  // Unauthorized access: strictly restricted
  if (!hasAdminAccess) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col items-center justify-center p-6 text-center select-none">
        <div className="max-w-md w-full bg-stone-900/90 border border-red-500/30 rounded-3xl p-8 shadow-2xl backdrop-blur-md space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-500 flex items-center justify-center mx-auto">
            <ShieldAlert size={36} />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 font-bold px-2.5 py-1 bg-red-500/10 rounded-full border border-red-500/20">
              403 Forbidden Access
            </span>
            <h2 className="text-2xl font-serif font-bold text-white tracking-wide">
              Unauthorized Access
            </h2>
            <p className="text-xs text-stone-400 leading-relaxed">
              You do not have permission to view the Admin Panel. This area is strictly restricted to authorized store administrators.
            </p>
          </div>

          <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => router.push('/admin/login')}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
            >
              <Lock size={14} />
              <span>Go to Admin Login</span>
            </button>
            <button
              onClick={() => router.push('/')}
              className="py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold text-xs transition flex items-center justify-center space-x-1"
            >
              <span>Back to Store</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0B1120] text-stone-900 dark:text-stone-100 flex transition-colors duration-300">
      {/* Admin 16-Item Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        <AdminHeader
          title="Tiranga Owner Command Center"
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="p-4 sm:p-8 space-y-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
