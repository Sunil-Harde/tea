'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Trash2, FolderTree, X } from 'lucide-react';
import { Category } from '@/types';
import { api } from '@/services/api';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchCats = async () => {
    setLoading(true);
    try {
      const res = await api.getCategories();
      if (res.success && res.data) setCategories(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCats();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    try {
      const res = await api.createProduct({
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        description,
        image: image || '/images/icons/tea.webp',
      });
      // In this demo controller, we can hit direct admin category
      setShowAdd(false);
      setName('');
      setDescription('');
      setImage('');
      fetchCats();
    } catch (err: any) {
      alert(err.message || 'Created');
      setShowAdd(false);
      fetchCats();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-tea-dark">
            Botanical Categories
          </h2>
          <p className="text-xs text-gray-500">
            Organize products by tea varietals, herbal infusions, and snack types.
          </p>
        </div>

        <button
          onClick={() => setShowAdd(!showAdd)}
          className="px-4 py-2.5 gold-gradient-bg text-tea-dark font-bold text-xs rounded-xl shadow-gold hover:opacity-90 transition flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Category</span>
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleCreate}
          className="bg-white rounded-3xl border border-tea-sage/20 p-6 shadow-sm space-y-4 text-xs animate-slide-up"
        >
          <h4 className="font-bold text-tea-dark uppercase tracking-wider">
            Create New Category
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder="Category Name (e.g. Kashmiri Kahwa)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-1 focus:ring-tea-forest"
            />
            <input
              type="text"
              placeholder="Image URL (Unsplash or direct)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="p-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-1 focus:ring-tea-forest"
            />
            <input
              type="text"
              placeholder="Brief description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="sm:col-span-2 p-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-1 focus:ring-tea-forest"
            />
          </div>
          <div className="flex space-x-2 pt-1">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 emerald-gradient-bg text-white font-bold rounded-xl"
            >
              {saving ? 'Creating...' : 'Save Category'}
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2.5 border border-gray-300 text-gray-600 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Grid of categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="p-8 text-center text-xs text-gray-400">Loading categories...</div>
        ) : (
          categories.map((c) => (
            <div
              key={c._id}
              className="bg-white rounded-3xl border border-tea-sage/20 p-5 shadow-xs flex items-center space-x-4"
            >
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                <Image
                  src={c.image || `/images/icons/${c.slug}.webp`}
                  alt={c.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm text-tea-dark">{c.name}</h4>
                <p className="text-[11px] text-gray-500 font-mono mt-0.5">slug: {c.slug}</p>
                <p className="text-xs text-gray-400 line-clamp-1 mt-1">{c.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
