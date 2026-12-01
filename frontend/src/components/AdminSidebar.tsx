'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  FolderTree,
  PackageCheck,
  Users,
  CreditCard,
  Boxes,
  Star,
  Bell,
  Globe,
  MessageCircle,
  Smartphone,
  FileText,
  TrendingUp,
  ShieldCheck,
  LogOut,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';

export const AdminSidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { logout, user } = useAuth();

  const currentTab = searchParams.get('tab');

   

  // Exactly 16 items as specified in requirements
  const menuItems = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Products', href: '/admin/products', icon: ShoppingBag },
    { label: 'Categories', href: '/admin/categories', icon: FolderTree },
    { label: 'Orders', href: '/admin/orders', icon: PackageCheck },
    { label: 'Customers', href: '/admin/customers', icon: Users },
    { label: 'Payments', href: '/admin/payments', icon: CreditCard },
    { label: 'Inventory', href: '/admin/inventory', icon: Boxes },
    { label: 'Reviews', href: '/admin/reviews', icon: Star },
    { label: 'Notifications', href: '/admin/notifications', icon: Bell },
    { label: 'Website Settings', href: '/admin/settings?tab=website', icon: Globe },
    { label: 'WhatsApp Settings', href: '/admin/settings?tab=whatsapp', icon: MessageCircle },
    { label: 'SMS Settings', href: '/admin/settings?tab=sms', icon: Smartphone },
    { label: 'Reports', href: '/admin/reports', icon: FileText },
    { label: 'Analytics', href: '/admin/analytics', icon: TrendingUp },
    { label: 'Admin Profile', href: '/admin/profile', icon: ShieldCheck },
  ];

  const handleAdminLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('tiranga_admin_token');
      localStorage.removeItem('tiranga_admin_user');
      localStorage.removeItem('tiranga_token');
      localStorage.removeItem('tiranga_user');
    }
    logout();
    router.push('/admin/login');
  };

  const isItemActive = (href: string) => {
    if (href.includes('?tab=')) {
      const tabParam = href.split('?tab=')[1];
      return pathname === '/admin/settings' && currentTab === tabParam;
    }
    if (href === '/admin/dashboard') {
      return pathname === '/admin/dashboard' || pathname === '/admin';
    }
    return pathname === href;
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#14231B] text-[#F3EED9] flex flex-col justify-between border-r border-[#2C4A38]/50 transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 flex flex-col min-h-0">
          {/* Logo & Brand Header */}
          <div className="p-4 border-b border-[#2C4A38]/40 flex items-center justify-between shrink-0">
            <div className="space-y-1">
              <Logo variant="dark" size="sm" />
              <div className="flex items-center space-x-1.5 pl-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[9px] font-mono tracking-widest uppercase text-emerald-300 font-bold">
                  Business Owner Portal
                </span>
              </div>
            </div>
            <span className="text-[10px] bg-amber-400/10 text-amber-300 border border-amber-400/20 px-2 py-0.5 rounded-md font-mono shrink-0">
              v2.4
            </span>
          </div>

          {/* 16-Item Scrollable Navigation Menu */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              const active = isItemActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold shadow-md shadow-amber-900/30'
                      : 'text-stone-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon size={16} className={active ? 'text-stone-950' : 'text-amber-400/80'} />
                    <span>{item.label}</span>
                  </div>
                  {active && <ChevronRight size={14} className="text-stone-950" />}
                </Link>
              );
            })}

            {/* Item 16: Logout */}
            <div className="pt-2 border-t border-[#2C4A38]/40">
              <button
                onClick={handleAdminLogout}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/15 hover:text-red-200 transition"
              >
                <div className="flex items-center space-x-3">
                  <LogOut size={16} className="text-red-400" />
                  <span>Logout</span>
                </div>
                <span className="text-[10px] font-mono text-red-400">Exit</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Admin Badge & Storefront Preview */}
        <div className="p-3 border-t border-[#2C4A38]/40 shrink-0 bg-[#0E1A14]">
          <div className="flex items-center justify-between px-2 py-1.5 text-[11px] text-stone-400">
            <div className="flex items-center space-x-2 truncate">
              <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-[10px]">
                A
              </div>
              <div className="truncate">
                <p className="font-bold text-stone-200 text-[11px] truncate">
                  {user?.name || 'Store Owner'}
                </p>
                <p className="text-[10px] text-stone-500 truncate">admin@tirangatea.com</p>
              </div>
            </div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              title="Open Live Public Storefront in new tab"
              className="p-1.5 rounded-lg text-stone-400 hover:text-amber-300 hover:bg-white/5 transition"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};
