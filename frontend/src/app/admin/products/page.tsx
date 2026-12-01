'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Trash2, Edit2, X } from 'lucide-react';
import { Product, Category } from '@/types';
import { api } from '@/services/api';

const DEFAULT_IMAGE = '/images/products/tiranga-green-tea/main.webp';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Add / Edit Product Modal
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: 350,
    discountPrice: 299,
    stock: 100,
    shortDescription: '',
    description: '',
    imageUrl: DEFAULT_IMAGE,
    isFeatured: false,
    isBestSeller: true,
    isCombo: false,
  });
  const [saving, setSaving] = useState(false);

  const getDefaultFormData = (defaultCategoryId = categories[0]?._id || '') => ({
    name: '',
    category: defaultCategoryId,
    price: 350,
    discountPrice: 299,
    stock: 100,
    shortDescription: '',
    description: '',
    imageUrl: DEFAULT_IMAGE,
    isFeatured: false,
    isBestSeller: true,
    isCombo: false,
  });

  const fetchProductsAndCategories = async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([api.getProducts({ limit: 100 }), api.getCategories()]);
      if (pRes.success && pRes.data) setProducts(pRes.data);
      if (cRes.success && cRes.data) {
        setCategories(cRes.data);
        if (cRes.data[0]) {
          setFormData((prev) => ({ ...prev, category: prev.category || cRes.data[0]._id }));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsAndCategories();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setFormData(getDefaultFormData());
    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    const categoryId =
      typeof product.category === 'object' && product.category !== null
        ? product.category._id
        : product.category || categories[0]?._id || '';

    setEditingId(product._id);
    setFormData({
      name: product.name || '',
      category: categoryId,
      price: Number(product.price) || 0,
      discountPrice: Number(product.discountPrice) || 0,
      stock: Number(product.stock) || 0,
      shortDescription: product.shortDescription || '',
      description: product.description || '',
      imageUrl: product.image || product.images?.[0] || DEFAULT_IMAGE,
      isFeatured: Boolean(product.isFeatured),
      isBestSeller: Boolean(product.isBestSeller),
      isCombo: Boolean(product.isCombo),
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category) return;

    setSaving(true);
    try {
      const payload = {
        ...formData,
        images: [formData.imageUrl],
        weightOptions: [
          {
            weight: '100 ml',
            price: Number(formData.price),
            discountPrice: Number(formData.discountPrice),
            stock: 50,
          },
          {
            weight: '250 ml',
            price: Math.round(Number(formData.price) * 2.2),
            discountPrice: Math.round(Number(formData.discountPrice) * 2.2),
            stock: 50,
          },
        ],
      };

      const res = editingId
        ? await api.updateProduct(editingId, payload)
        : await api.createProduct(payload);

      if (res.success) {
        closeModal();
        setFormData(getDefaultFormData());
        fetchProductsAndCategories();
      }
    } catch (err: any) {
      alert(err.message || `Failed to ${editingId ? 'update' : 'create'} product`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this product from the catalog?')) return;
    try {
      const res = await api.deleteProduct(id);
      if (res.success) {
        fetchProductsAndCategories();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete product');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-tea-dark dark:text-white">
            Product Catalog Management
          </h2>
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Create new tea varieties, update pricing, stock inventory, and bundle deals.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 gold-gradient-bg text-tea-dark font-bold text-xs rounded-xl shadow-gold hover:opacity-90 transition flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-tea-sage/20 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-tea-cream/60 dark:bg-slate-800/80 border-b border-gray-100 dark:border-slate-800 text-gray-400 dark:text-slate-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price (MRP)</th>
                <th className="p-4">Discount Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Rating</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400 dark:text-slate-500">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400 dark:text-slate-500">
                    No products found. Click &quot;Add New Product&quot; to create one.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-tea-cream/30 dark:hover:bg-slate-800/40 transition">
                    <td className="p-4 flex items-center space-x-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-800 flex-shrink-0">
                        <Image
                          src={p.image || p.images[0] || `/images/products/${p.slug}/main.webp`}
                          alt={p.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-tea-dark dark:text-white">{p.name}</h4>
                        <div className="flex items-center space-x-1 mt-0.5">
                          {p.isBestSeller && (
                            <span className="text-[9px] bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 dark:border dark:border-amber-700/50 font-bold px-1.5 py-0.2 rounded">
                              Bestseller
                            </span>
                          )}
                          {p.isCombo && (
                            <span className="text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border dark:border-emerald-700/50 font-bold px-1.5 py-0.2 rounded">
                              Combo
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600 dark:text-slate-300 font-medium">
                      {typeof p.category === 'object' ? p.category.name : 'Tea'}
                    </td>
                    <td className="p-4 text-gray-400 dark:text-slate-500 line-through">₹{p.price}</td>
                    <td className="p-4 font-bold text-tea-forest dark:text-emerald-400 text-sm">
                      ₹{p.discountPrice}
                    </td>
                    <td className="p-4">
                      <span
                        className={`font-semibold ${
                          p.stock > 10
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400 font-bold'
                        }`}
                      >
                        {p.stock} units
                      </span>
                    </td>
                    <td className="p-4 font-bold text-tea-dark dark:text-white">★ {p.rating.toFixed(1)}</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <button
                          onClick={() => openEditModal(p)}
                          className="p-1.5 text-gray-400 hover:text-tea-forest dark:hover:text-emerald-400 rounded-lg transition"
                          title="Edit product"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg transition"
                          title="Delete product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={closeModal} />

          <div className="relative bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl z-10 space-y-4 max-h-[90vh] overflow-y-auto animate-slide-up text-xs">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
              <h3 className="font-serif font-bold text-base text-tea-dark dark:text-white">
                {editingId ? 'Edit Catalog Product' : 'Create New Catalog Product'}
              </h3>
              <button
                onClick={closeModal}
                className="p-1 text-gray-400 hover:text-gray-700 dark:hover:text-slate-200"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Kashmiri Saffron Kahwa Green Tea"
                  className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">Botanical Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-tea-forest bg-white dark:bg-slate-800 text-tea-dark dark:text-white"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id} className="dark:bg-slate-800">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">Available Stock Units *</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">MRP Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">Offer Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formData.discountPrice}
                    onChange={(e) => setFormData({ ...formData, discountPrice: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">Product Image URL *</label>
                <input
                  type="text"
                  required
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="/images/products/tiranga-green-tea/main.webp"
                  className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">Short Description</label>
                <input
                  type="text"
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="e.g. Crisp whole leaves infused with saffron and almonds"
                  className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-slate-300 font-bold mb-1">Full Description</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detailed botanical notes, harvesting altitude, tasting profile..."
                  className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-tea-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-tea-forest"
                />
              </div>

              <div className="flex space-x-6 text-xs pt-1 text-tea-dark dark:text-slate-300">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isBestSeller}
                    onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                    className="accent-tea-forest"
                  />
                  <span>Mark as Bestseller</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isCombo}
                    onChange={(e) => setFormData({ ...formData, isCombo: e.target.checked })}
                    className="accent-tea-forest"
                  />
                  <span>Mark as Combo Deal</span>
                </label>
              </div>

              <div className="flex space-x-2 pt-3 border-t border-gray-100 dark:border-slate-800">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 emerald-gradient-bg text-white font-bold rounded-xl hover:shadow-gold transition disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Product to Store'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-3 border border-gray-300 dark:border-slate-700 text-gray-600 dark:text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}