'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, Plus, Bell, ExternalLink } from 'lucide-react';
import { Logo } from '@/components/Logo';

interface AdminHeaderProps {
  title: string;
  onMenuToggle: () => void;
  actionButton?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  title,
  onMenuToggle,
  actionButton,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-dark-card/95 backdrop-blur-md border-b border-tea-sage/20 dark:border-dark-border px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs transition-colors duration-300">
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 text-tea-dark dark:text-dark-text hover:bg-tea-mint dark:hover:bg-slate-800 rounded-lg transition min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          <Menu size={22} />
        </button>
        <div className="lg:hidden">
          <Logo size="sm" />
        </div>
        <div>
          <h1 className="text-lg sm:text-xl font-serif font-bold text-tea-dark dark:text-dark-text leading-tight">
            {title}
          </h1>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium hidden sm:inline-flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Tiranga Tea Cloud POS & Fulfillment Active</span>
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <Link
          href="/"
          target="_blank"
          className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-tea-sage/30 text-xs font-semibold text-tea-forest hover:bg-tea-mint transition"
        >
          <span>Storefront</span>
          <ExternalLink size={13} />
        </Link>

        {actionButton && (
          actionButton.href ? (
            <Link
              href={actionButton.href}
              className="px-3.5 py-1.5 gold-gradient-bg text-tea-dark font-bold text-xs rounded-lg hover:shadow-gold transition flex items-center space-x-1.5"
            >
              <Plus size={15} />
              <span>{actionButton.label}</span>
            </Link>
          ) : (
            <button
              onClick={actionButton.onClick}
              className="px-3.5 py-1.5 gold-gradient-bg text-tea-dark font-bold text-xs rounded-lg hover:shadow-gold transition flex items-center space-x-1.5"
            >
              <Plus size={15} />
              <span>{actionButton.label}</span>
            </button>
          )
        )}
      </div>
    </header>
  );
};
