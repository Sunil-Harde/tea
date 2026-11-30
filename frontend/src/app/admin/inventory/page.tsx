'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Boxes,
  AlertTriangle,
  CheckCircle2,
  Plus,
  RefreshCw,
  Search,
  ExternalLink,
  Save,
} from 'lucide-react';
import { api } from '@/services/api';
import { Product } from '@/types';

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [editedStock, setEditedStock] = useState<Record<string, number>>({});
  const [saveSuccessId, setSaveSuccessId] = useState<string | null>(null);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const res = await api.getProducts({ limit: 50 });
      if (res.success && res.data) {
        setProducts(res.data);
      }
    } catch (e) {
      console.error('Failed to load inventory', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleStockChange = (id: string, value: number) => {
    setEditedStock((prev) => ({ ...prev, [id]: value }));
  };

  const handleSaveStock = async (product: Product) => {
    const newStock = editedStock[product._id] !== undefined ? editedStock[product._id] : product.stock;
    setUpdatingId(product._id);
    try {
      const res = await api.updateProduct(product._id, { stock: newStock });
      if (res.success) {
        setProducts((prev) =>
          prev.map((p) => (p._id === product._id ? { ...p, stock: newStock } : p))
        );
        setSaveSuccessId(product._id);
        setTimeout(() => setSaveSuccessId(null), 2500);
      }
    } catch (e) {
      alert('Failed to update stock');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleQuickAdd = async (product: Product, delta: number) => {
    const currentStock = editedStock[product._id] !== undefined ? editedStock[product._id] : product.stock;
    const newStock = Math.max(0, currentStock + delta);
    handleStockChange(product._id, newStock);

    setUpdatingId(product._id);
    try {
      const res = await api.updateProduct(product._id, { stock: newStock });
      if (res.success) {
        setProducts((prev) =>
          prev.map((p) => (p._id === product._id ? { ...p, stock: newStock } : p))
        );
        setSaveSuccessId(product._id);
        setTimeout(() => setSaveSuccessId(null), 2000);
      }
    } catch (e) {
      alert('Failed to quick add stock');
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockCount = products.filter((p) => (p.stock || 0) <= 10).length;

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
            Inventory & Stock Health Console
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Monitor real-time warehouse counts, low stock warnings, and quick batch restocks for all 10 healthy products.
          </p>
        </div>

        <button
          onClick={fetchInventory}
          className="p-2.5 rounded-xl border border-stone-200 hover:border-amber-500 text-stone-600 hover:text-amber-700 transition bg-white w-max"
          title="Refresh Inventory"
        >
          <RefreshCw size={15} />
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
              Catalog Items
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
              {products.length} Products
            </h3>
            <span className="text-[11px] text-stone-500 font-semibold block mt-0.5">
              100% active healthy inventory
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
            <Boxes size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
              Low Stock Warnings
            </span>
            <h3 className="text-2xl font-serif font-bold text-amber-700 mt-1">
              {lowStockCount} Items Low
            </h3>
            <span className="text-[11px] text-amber-600 font-semibold block mt-0.5">
              Stock count $\le$ 10 units
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <AlertTriangle size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
              Warehouse Status
            </span>
            <h3 className="text-2xl font-serif font-bold text-emerald-800 mt-1">
              Healthy
            </h3>
            <span className="text-[11px] text-emerald-600 font-semibold block mt-0.5">
              Ready for immediate dispatch
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between text-xs">
        <div className="relative w-full sm:w-80">
          <Search size={14} className="absolute left-3 top-3 text-stone-400" />
          <input
            type="text"
            placeholder="Search healthy products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:ring-1 focus:ring-amber-500 text-xs"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-[#FAF8F5] border-b border-stone-100 text-stone-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Product Name</th>
                <th className="p-4">Price</th>
                <th className="p-4">Current Stock</th>
                <th className="p-4">Health Status</th>
                <th className="p-4 text-center">Quick Restock</th>
                <th className="p-4 text-center">Save</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-stone-400">
                    Loading inventory records...
                  </td>
                </tr>
              ) : (
                filtered.map((prod) => {
                  const currentStock =
                    editedStock[prod._id] !== undefined ? editedStock[prod._id] : prod.stock;
                  const isLow = currentStock <= 10;
                  const isOut = currentStock <= 0;

                  return (
                    <tr key={prod._id} className="hover:bg-amber-50/30 transition">
                      <td className="p-4">
                        <p className="font-bold text-stone-900">{prod.name}</p>
                        <span className="text-[10px] text-stone-400 font-mono">
                          {prod.sku || `SKU-${prod.slug}`}
                        </span>
                      </td>

                      <td className="p-4 font-bold text-stone-900">
                        ₹{prod.discountPrice || prod.price}
                      </td>

                      <td className="p-4">
                        <input
                          type="number"
                          min={0}
                          value={currentStock}
                          onChange={(e) => handleStockChange(prod._id, Number(e.target.value))}
                          className="w-20 p-2 rounded-xl border border-stone-300 font-mono font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 text-center"
                        />
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            isOut
                              ? 'bg-red-100 text-red-800'
                              : isLow
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {isOut ? 'OUT OF STOCK' : isLow ? 'LOW STOCK ALERT' : 'IN STOCK'}
                        </span>
                      </td>

                      <td className="p-4 text-center space-x-1">
                        <button
                          onClick={() => handleQuickAdd(prod, 10)}
                          disabled={updatingId === prod._id}
                          className="px-2.5 py-1 bg-stone-100 hover:bg-amber-100 text-stone-700 font-bold rounded-lg text-[11px] transition"
                        >
                          +10
                        </button>
                        <button
                          onClick={() => handleQuickAdd(prod, 50)}
                          disabled={updatingId === prod._id}
                          className="px-2.5 py-1 bg-stone-100 hover:bg-amber-100 text-stone-700 font-bold rounded-lg text-[11px] transition"
                        >
                          +50
                        </button>
                      </td>

                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleSaveStock(prod)}
                          disabled={updatingId === prod._id}
                          className="p-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold transition shadow-xs disabled:opacity-50 inline-flex items-center space-x-1"
                        >
                          <Save size={13} />
                          <span className="text-[11px]">
                            {saveSuccessId === prod._id ? 'Saved!' : 'Save'}
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
