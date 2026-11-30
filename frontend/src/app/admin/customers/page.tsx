'use client';

import React, { useState, useEffect } from 'react';
import { Users, Phone, Mail, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { User } from '@/types';
import { api } from '@/services/api';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      try {
        const res = await api.getAdminCustomers();
        if (res.success && res.data) {
          setCustomers(res.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-tea-dark dark:text-white">
          Registered Patrons & Customers
        </h2>
        <p className="text-xs text-gray-500 dark:text-slate-400">
          Directory of registered tea lovers, their verification status, and saved address profiles.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-tea-sage/20 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-tea-cream/60 dark:bg-slate-800/80 border-b border-gray-100 dark:border-slate-800 text-gray-400 dark:text-slate-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Email</th>
                <th className="p-4">Saved Addresses</th>
                <th className="p-4">Phone Status</th>
                <th className="p-4">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400 dark:text-slate-500">
                    Loading customer directory...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400 dark:text-slate-500">
                    No customers registered yet.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c._id} className="hover:bg-tea-cream/30 dark:hover:bg-slate-800/40 transition">
                    <td className="p-4 flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full emerald-gradient-bg text-tea-cream flex items-center justify-center font-bold text-xs">
                        {c.name.charAt(0)}
                      </div>
                      <span className="font-bold text-tea-dark dark:text-white">{c.name}</span>
                    </td>
                    <td className="p-4 font-mono font-medium text-tea-dark dark:text-slate-200">{c.phone}</td>
                    <td className="p-4 text-gray-500 dark:text-slate-400">{c.email || 'N/A'}</td>
                    <td className="p-4 text-gray-600 dark:text-slate-300">
                      {c.addresses?.length || 0} locations
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border dark:border-emerald-700/50 flex items-center space-x-1 w-max">
                        <CheckCircle2 size={11} />
                        <span>Verified</span>
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] bg-tea-mint dark:bg-emerald-950/70 text-tea-forest dark:text-emerald-300 px-2 py-0.5 rounded font-bold uppercase">
                        {c.role}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
