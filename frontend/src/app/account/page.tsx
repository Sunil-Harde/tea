'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  ShoppingBag,
  MapPin,
  Heart,
  Truck,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Sparkles,
  LayoutDashboard,
  FileText,
  RotateCcw,
  XCircle,
  MessageCircle,
  Printer,
  X,
  CreditCard,
  AlertCircle,
  QrCode,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Order, Product } from '@/types';
import { api } from '@/services/api';

export default function AccountPage() {
  const router = useRouter();
  const { user, logout, isAdmin, addAddress, deleteAddress, updateProfile } = useAuth();
  const { wishlistProducts } = useWishlist();
  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses' | 'wishlist' | 'payments'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Reorder Toast
  const [reorderSuccessMsg, setReorderSuccessMsg] = useState('');

  // Invoice Modal State
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  // Order Cancellation State
  const [cancellingOrder, setCancellingOrder] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState('Change of delivery address / mind');
  const [isCancelling, setIsCancelling] = useState(false);

  // UPI Payment Modal State
  const [upiPaymentOrder, setUpiPaymentOrder] = useState<Order | null>(null);

  // Add Address State
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: '',
    landmark: '',
    city: 'Kolhapur',
    state: 'Maharashtra',
    pincode: '',
  });

  // Edit Profile State
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');
  const [profileMsg, setProfileMsg] = useState('');

  const fetchMyOrders = async () => {
    try {
      const res = await api.getMyOrders();
      if (res.success && res.data) {
        setOrders(res.data);
      }
    } catch (e) {
      console.error('Failed to load my orders', e);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }

    setProfileName(user.name || '');
    setProfileEmail(user.email || '');
    fetchMyOrders();
  }, [user, router]);

  // Handle 1-Click Repeat Order
  const handleReorder = (ord: Order) => {
    let count = 0;
    ord.orderItems.forEach((item) => {
      // Re-create product representation
      const prodId = typeof item.product === 'object' ? (item.product as any)._id : item.product;
      const mockProduct: Product = {
        _id: prodId || `prod-${item.slug}`,
        name: item.name,
        slug: item.slug,
        shortDescription: item.name,
        description: item.name,
        image: item.image,
        images: [item.image],
        price: item.price,
        discountPrice: item.price,
        weightOptions: [{ weight: item.weight || '100 ml', price: item.price, discountPrice: item.price, stock: 50 }],
        defaultWeight: item.weight || '100 ml',
        stock: 50,
        sku: 'REORDER',
        rating: 5,
        numReviews: 1,
        isFeatured: false,
        isBestSeller: false,
        isCombo: false,
        tags: [],
        benefits: [],
        ingredients: [],
        reviews: [],
        category: 'tea',
      };
      addToCart(mockProduct, item.weight, item.quantity);
      count += item.quantity;
    });

    setReorderSuccessMsg(`Added ${count} items from Order #${ord.orderId} to your cart!`);
    setTimeout(() => setReorderSuccessMsg(''), 4000);
  };

  // Handle Order Cancellation
  const handleConfirmCancel = async () => {
    if (!cancellingOrder) return;
    setIsCancelling(true);
    try {
      const res = await api.cancelOrder(cancellingOrder._id, cancelReason);
      if (res.success) {
        setOrders((prev) =>
          prev.map((o) => (o._id === cancellingOrder._id ? { ...o, orderStatus: 'Cancelled' } : o))
        );
        setCancellingOrder(null);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to cancel order.');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.street || !newAddr.city || !newAddr.pincode) return;

    const ok = await addAddress(newAddr);
    if (ok) {
      setShowAddAddress(false);
      setNewAddr({
        name: user?.name || '',
        phone: user?.phone || '',
        street: '',
        landmark: '',
        city: 'Kolhapur',
        state: 'Maharashtra',
        pincode: '',
      });
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateProfile({ name: profileName, email: profileEmail });
    if (ok) {
      setProfileMsg('Profile updated successfully!');
      setTimeout(() => setProfileMsg(''), 3000);
    }
  };

  if (!user) return null;

  // Calculate pending balances across orders
  const pendingOrders = orders.filter((o) => !o.isPaid && o.orderStatus !== 'Cancelled');
  const totalPendingBalance = pendingOrders.reduce((sum, o) => sum + ((o.remainingBalance && o.remainingBalance > 0) ? o.remainingBalance : o.totalPrice), 0);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Profile Header Hero Card */}
      <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl emerald-gradient-bg border-2 border-tea-gold flex items-center justify-center text-tea-cream font-serif font-bold text-2xl shadow-gold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-tea-dark dark:text-dark-text">
                {user.name}
              </h1>
            </div>
            <p className="text-xs text-gray-500 dark:text-dark-muted mt-0.5 font-medium">
              +91 {user.phone} {user.email ? `• ${user.email}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="https://wa.me/918390092632?text=Hello%20Tiranga%20Tea%20Team!%20I%20need%20assistance%20with%20my%20account."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-xs min-h-[44px]"
          >
            <MessageCircle size={15} />
            <span>Chat on WhatsApp</span>
          </a>

          <button
            onClick={logout}
            className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 text-xs font-semibold flex items-center space-x-1.5 transition min-h-[44px]"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Reorder Success Toast */}
      {reorderSuccessMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/50 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center justify-between animate-fade-in">
          <div className="flex items-center space-x-2">
            <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
            <span>{reorderSuccessMsg}</span>
          </div>
          <Link href="/cart" className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-[11px]">
            View Cart & Checkout →
          </Link>
        </div>
      )}

      {/* Pending Balance Warning Banner if Any */}
      {totalPendingBalance > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-700/50 text-amber-900 dark:text-amber-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5">
            <AlertCircle size={18} className="text-amber-600 dark:text-amber-400 flex-shrink-0" />
            <div>
              <span className="font-bold block">Pending Balance Reminder</span>
              <span>
                You have {pendingOrders.length} pending Cash on Delivery / Balance order(s) totaling <strong>₹{totalPendingBalance}</strong>.
              </span>
            </div>
          </div>
          <button
            onClick={() => {
              if (pendingOrders[0]) setUpiPaymentOrder(pendingOrders[0]);
            }}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs rounded-xl shadow-xs self-start sm:self-auto min-h-[44px]"
          >
            Pay Balance via UPI
          </button>
        </div>
      )}

      {/* Main Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <aside className="space-y-1.5">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full p-3.5 rounded-2xl text-left text-xs font-semibold flex items-center justify-between transition min-h-[44px] ${
              activeTab === 'orders'
                ? 'emerald-gradient-bg text-white shadow-sm font-bold'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text hover:bg-tea-mint/50 dark:hover:bg-slate-800 border border-tea-sage/20 dark:border-dark-border'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <ShoppingBag size={17} />
              <span>Orders & Consignments</span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-bold">
              {orders.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('payments')}
            className={`w-full p-3.5 rounded-2xl text-left text-xs font-semibold flex items-center justify-between transition min-h-[44px] ${
              activeTab === 'payments'
                ? 'emerald-gradient-bg text-white shadow-sm font-bold'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text hover:bg-tea-mint/50 dark:hover:bg-slate-800 border border-tea-sage/20 dark:border-dark-border'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <CreditCard size={17} />
              <span>Payments & Invoices</span>
            </div>
            {totalPendingBalance > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-white font-bold">
                Due
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full p-3.5 rounded-2xl text-left text-xs font-semibold flex items-center justify-between transition min-h-[44px] ${
              activeTab === 'wishlist'
                ? 'emerald-gradient-bg text-white shadow-sm font-bold'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text hover:bg-tea-mint/50 dark:hover:bg-slate-800 border border-tea-sage/20 dark:border-dark-border'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Heart size={17} />
              <span>Saved Blends</span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-bold">
              {wishlistProducts.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full p-3.5 rounded-2xl text-left text-xs font-semibold flex items-center space-x-2.5 transition min-h-[44px] ${
              activeTab === 'addresses'
                ? 'emerald-gradient-bg text-white shadow-sm font-bold'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text hover:bg-tea-mint/50 dark:hover:bg-slate-800 border border-tea-sage/20 dark:border-dark-border'
            }`}
          >
            <MapPin size={17} />
            <span>Delivery Addresses</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full p-3.5 rounded-2xl text-left text-xs font-semibold flex items-center space-x-2.5 transition min-h-[44px] ${
              activeTab === 'profile'
                ? 'emerald-gradient-bg text-white shadow-sm font-bold'
                : 'bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text hover:bg-tea-mint/50 dark:hover:bg-slate-800 border border-tea-sage/20 dark:border-dark-border'
            }`}
          >
            <UserIcon size={17} />
            <span>Profile & Security</span>
          </button>
        </aside>

        {/* Tab Content Display Area */}
        <main className="lg:col-span-3 space-y-6">
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-tea-dark dark:text-dark-text">Order History & Tracking</h3>
                <span className="text-xs text-gray-500 dark:text-dark-muted">Instant tracking & 1-click reorder</span>
              </div>

              {loadingOrders ? (
                <div className="p-8 text-center text-xs text-gray-500 animate-pulse">
                  Loading order consignments...
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-8 text-center space-y-3">
                  <ShoppingBag size={36} className="mx-auto text-tea-sage dark:text-emerald-500" />
                  <p className="text-xs text-gray-500 dark:text-dark-muted">You have not placed any orders yet.</p>
                  <Link
                    href="/shop"
                    className="inline-block px-5 py-2.5 emerald-gradient-bg text-white rounded-full text-xs font-bold"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                orders.map((ord) => {
                  const canCancel = ['Pending', 'Confirmed', 'Processing'].includes(ord.orderStatus);

                  return (
                    <div
                      key={ord._id}
                      className="bg-white dark:bg-dark-card rounded-3xl border border-tea-sage/20 dark:border-dark-border p-5 sm:p-6 shadow-xs space-y-4"
                    >
                      {/* Order Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 dark:border-slate-800 pb-3 text-xs">
                        <div>
                          <span className="text-[10px] text-gray-400 dark:text-slate-500 block font-bold">ORDER ID</span>
                          <span className="font-mono font-bold text-tea-dark dark:text-dark-text text-sm">
                            #{ord.orderId}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 dark:text-slate-500 block font-bold">DATE PLACED</span>
                          <span className="text-gray-700 dark:text-slate-300 font-medium">
                            {new Date(ord.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 dark:text-slate-500 block font-bold">TOTAL AMOUNT</span>
                          <span className="font-bold text-tea-forest dark:text-emerald-400 text-sm">₹{ord.totalPrice}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 dark:text-slate-500 block font-bold">STATUS</span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              ord.orderStatus === 'Delivered'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/50'
                                : ord.orderStatus === 'Shipped' || ord.orderStatus === 'Out for Delivery'
                                ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-700/50'
                                : ord.orderStatus === 'Cancelled'
                                ? 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 border border-red-300 dark:border-red-700/50'
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/50'
                            }`}
                          >
                            {ord.orderStatus}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 dark:text-slate-500 block font-bold">PAYMENT</span>
                          <span
                            className={`text-[11px] font-bold ${
                              ord.isPaid ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                            }`}
                          >
                            {ord.isPaid ? 'PAID' : `COD Pending (₹${ord.remainingBalance || ord.totalPrice})`}
                          </span>
                        </div>
                      </div>

                      {/* Items in Consignment */}
                      <div className="divide-y divide-gray-50 dark:divide-slate-800 text-xs">
                        {ord.orderItems.map((item, idx) => (
                          <div key={idx} className="py-2 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 dark:bg-slate-800 flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <span className="font-bold text-tea-dark dark:text-dark-text block">{item.name}</span>
                                <span className="text-[10px] text-gray-500 dark:text-dark-muted">
                                  {item.weight} × {item.quantity}
                                </span>
                              </div>
                            </div>
                            <span className="font-semibold text-tea-dark dark:text-dark-text">
                              ₹{item.price * item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons Bar */}
                      <div className="pt-2 border-t border-gray-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center space-x-2">
                          <Link
                            href={`/track-order?id=${ord.orderId}`}
                            className="px-3 py-1.5 rounded-xl gold-gradient-bg text-tea-dark font-bold text-[11px] shadow-xs flex items-center space-x-1 min-h-[38px]"
                          >
                            <Truck size={13} />
                            <span>Track Consignment</span>
                          </Link>

                          <button
                            onClick={() => setSelectedInvoiceOrder(ord)}
                            className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:text-tea-forest dark:hover:text-emerald-400 font-semibold text-[11px] flex items-center space-x-1 transition min-h-[38px]"
                          >
                            <FileText size={13} />
                            <span>GST Invoice</span>
                          </button>
                        </div>

                        <div className="flex items-center space-x-2">
                          {/* 1-Click Repeat Order */}
                          <button
                            onClick={() => handleReorder(ord)}
                            className="px-3 py-1.5 rounded-xl emerald-gradient-bg text-white font-bold text-[11px] flex items-center space-x-1 hover:shadow-xs transition min-h-[38px]"
                          >
                            <RotateCcw size={13} />
                            <span>Reorder Items</span>
                          </button>

                          {/* Cancel Order Option if before dispatch */}
                          {canCancel && (
                            <button
                              onClick={() => setCancellingOrder(ord)}
                              className="px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 font-semibold text-[11px] flex items-center space-x-1 transition min-h-[38px]"
                            >
                              <XCircle size={13} />
                              <span>Cancel</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 2: PAYMENTS & INVOICES */}
          {activeTab === 'payments' && (
            <div className="space-y-5 text-xs">
              <h3 className="font-serif font-bold text-lg text-tea-dark">Payment History & Tax Invoices</h3>

              <div className="bg-white rounded-3xl border border-tea-sage/20 p-6 shadow-xs space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-gray-100 pb-4">
                  <div className="p-4 bg-tea-cream/60 rounded-2xl border border-tea-sage/20">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Total Invoiced</span>
                    <span className="text-xl font-serif font-bold text-tea-forest">
                      ₹{orders.reduce((acc, o) => acc + (o.orderStatus !== 'Cancelled' ? o.totalPrice : 0), 0)}
                    </span>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200">
                    <span className="text-[10px] text-amber-700 uppercase font-bold block">Outstanding Balance</span>
                    <span className="text-xl font-serif font-bold text-amber-800">
                      ₹{totalPendingBalance}
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {orders.map((ord) => (
                    <div key={ord._id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="font-mono font-bold text-tea-dark block">#{ord.orderId}</span>
                        <span className="text-gray-500 text-[11px]">
                          {new Date(ord.createdAt).toLocaleDateString()} • {ord.paymentMethod}
                        </span>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="font-bold text-tea-dark">₹{ord.totalPrice}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            ord.isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {ord.isPaid ? 'PAID' : 'DUE / COD'}
                        </span>
                        <button
                          onClick={() => setSelectedInvoiceOrder(ord)}
                          className="px-2.5 py-1 rounded-lg border border-gray-200 text-gray-700 hover:text-tea-forest font-semibold flex items-center space-x-1"
                        >
                          <Printer size={12} />
                          <span>View Invoice</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-tea-dark">Saved Teas & Snacks</h3>
              {wishlistProducts.length === 0 ? (
                <div className="bg-white rounded-3xl border border-tea-sage/20 p-8 text-center space-y-3">
                  <Heart size={36} className="mx-auto text-tea-sage" />
                  <p className="text-xs text-gray-500">Your wishlist is currently empty.</p>
                  <Link
                    href="/shop"
                    className="inline-block px-5 py-2.5 emerald-gradient-bg text-white rounded-full text-xs font-bold"
                  >
                    Browse Blends
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlistProducts.map((p) => (
                    <div
                      key={p._id}
                      className="bg-white rounded-2xl border border-tea-sage/20 p-4 shadow-xs flex items-center space-x-3.5"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs text-tea-dark truncate">{p.name}</h4>
                        <span className="text-xs font-bold text-tea-forest block">
                          ₹{p.discountPrice}
                        </span>
                        <button
                          onClick={() => addToCart(p)}
                          className="mt-1.5 px-3 py-1 bg-tea-dark hover:bg-tea-forest text-white text-[11px] font-bold rounded-lg transition"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-tea-dark">
                  Delivery Addresses
                </h3>
                <button
                  onClick={() => setShowAddAddress(!showAddAddress)}
                  className="px-3.5 py-1.5 rounded-xl emerald-gradient-bg text-white font-bold text-xs flex items-center space-x-1"
                >
                  <Plus size={14} />
                  <span>Add New Address</span>
                </button>
              </div>

              {showAddAddress && (
                <form
                  onSubmit={handleSaveAddress}
                  className="bg-white rounded-3xl border border-tea-sage/30 p-5 shadow-sm space-y-3 text-xs animate-slide-up"
                >
                  <h4 className="font-bold text-tea-dark">Add New Consignment Destination</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Recipient Full Name"
                      required
                      value={newAddr.name}
                      onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                      className="p-2.5 rounded-xl border border-gray-300"
                    />
                    <input
                      type="tel"
                      placeholder="10-digit Phone"
                      required
                      value={newAddr.phone}
                      onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                      className="p-2.5 rounded-xl border border-gray-300"
                    />
                    <input
                      type="text"
                      placeholder="Street / Society Address"
                      required
                      value={newAddr.street}
                      onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                      className="sm:col-span-2 p-2.5 rounded-xl border border-gray-300"
                    />
                    <input
                      type="text"
                      placeholder="Landmark (Optional)"
                      value={newAddr.landmark}
                      onChange={(e) => setNewAddr({ ...newAddr, landmark: e.target.value })}
                      className="p-2.5 rounded-xl border border-gray-300"
                    />
                    <input
                      type="text"
                      placeholder="PIN Code"
                      required
                      value={newAddr.pincode}
                      onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                      className="p-2.5 rounded-xl border border-gray-300 font-mono"
                    />
                    <input
                      type="text"
                      placeholder="City (e.g. Kolhapur)"
                      required
                      value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      className="p-2.5 rounded-xl border border-gray-300"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      required
                      value={newAddr.state}
                      onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                      className="p-2.5 rounded-xl border border-gray-300"
                    />
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <button
                      type="submit"
                      className="px-4 py-2 emerald-gradient-bg text-white rounded-xl font-bold"
                    >
                      Save Destination
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddAddress(false)}
                      className="px-4 py-2 border border-gray-300 rounded-xl"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.addresses && user.addresses.length > 0 ? (
                  user.addresses.map((addr) => (
                    <div
                      key={addr._id}
                      className="bg-white rounded-3xl border border-tea-sage/20 p-5 shadow-xs space-y-2 relative text-xs"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-tea-dark">{addr.name}</span>
                        {addr.isDefault && (
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600">{addr.street}</p>
                      {addr.landmark && (
                        <p className="text-gray-500 text-[11px]">Landmark: {addr.landmark}</p>
                      )}
                      <p className="text-gray-600">
                        {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      <p className="text-tea-forest font-semibold">Ph: {addr.phone}</p>

                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => deleteAddress(addr._id!)}
                          className="text-red-500 hover:text-red-700 flex items-center space-x-1"
                        >
                          <Trash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500">No saved addresses yet.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: PROFILE */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-3xl border border-tea-sage/20 p-6 sm:p-8 shadow-xs space-y-5 text-xs">
              <h3 className="font-serif font-bold text-lg text-tea-dark">Profile Details & Security</h3>

              {profileMsg && (
                <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl font-medium">
                  {profileMsg}
                </div>
              )}

              <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-1 focus:ring-tea-forest"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Mobile Phone (Verified)</label>
                  <input
                    type="text"
                    disabled
                    value={user.phone}
                    className="w-full p-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-1 focus:ring-tea-forest"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 emerald-gradient-bg text-white font-bold rounded-xl"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* MODAL 1: GST TAX INVOICE PRINT VIEW */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setSelectedInvoiceOrder(null)}
          />

          <div className="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto space-y-6 text-xs animate-slide-up">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-2">
                <FileText size={18} className="text-tea-forest" />
                <h3 className="font-serif font-bold text-base text-tea-dark">
                  Tax Invoice • #{selectedInvoiceOrder.orderId}
                </h3>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg emerald-gradient-bg text-white font-bold text-xs flex items-center space-x-1"
                >
                  <Printer size={13} />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => setSelectedInvoiceOrder(null)}
                  className="p-1 text-gray-400 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Printable Invoice Sheet */}
            <div className="p-6 border border-gray-200 rounded-2xl space-y-5 bg-white text-gray-800">
              {/* Invoice Header */}
              <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-tea-dark">
                    TIRANGA TEA & HEALTHY SNACKS
                  </h2>
                  <p className="text-[10px] text-gray-500">
                    Near Rankala, Kolhapur, Maharashtra, India - 416012
                  </p>
                  <p className="text-[10px] text-gray-500">
                    Hotlines: +91 8390092632, +91 8788061690 | care@tirangatea.com
                  </p>
                  <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                    GSTIN: 27AABCT9982Q1ZP (FSSAI Lic. 11521055000214)
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-sm text-tea-forest uppercase block">Original Tax Invoice</span>
                  <span className="font-mono text-xs block">Invoice: INV-{selectedInvoiceOrder.orderId}</span>
                  <span className="text-[10px] text-gray-500 block">
                    Date: {new Date(selectedInvoiceOrder.createdAt).toLocaleDateString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Billed To / Shipped To */}
              <div className="grid grid-cols-2 gap-4 text-[11px] border-b border-gray-200 pb-4">
                <div>
                  <span className="font-bold text-gray-400 uppercase text-[9px] block">Customer (Billed To)</span>
                  <p className="font-bold text-tea-dark">{selectedInvoiceOrder.shippingAddress?.fullName}</p>
                  <p className="text-gray-600">Ph: {selectedInvoiceOrder.shippingAddress?.phone}</p>
                </div>
                <div>
                  <span className="font-bold text-gray-400 uppercase text-[9px] block">Shipping Destination</span>
                  <p className="text-gray-700">
                    {selectedInvoiceOrder.shippingAddress?.street}, {selectedInvoiceOrder.shippingAddress?.landmark || ''}
                  </p>
                  <p className="text-gray-700">
                    {selectedInvoiceOrder.shippingAddress?.city}, {selectedInvoiceOrder.shippingAddress?.state} - {selectedInvoiceOrder.shippingAddress?.pincode}
                  </p>
                </div>
              </div>

              {/* Items Table */}
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                    <th className="py-2">Item Description</th>
                    <th className="py-2">Size</th>
                    <th className="py-2 text-center">Qty</th>
                    <th className="py-2 text-right">Rate</th>
                    <th className="py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {selectedInvoiceOrder.orderItems.map((item, i) => (
                    <tr key={i}>
                      <td className="py-2.5 font-medium">{item.name}</td>
                      <td className="py-2.5 text-gray-500">{item.weight || '100 ml'}</td>
                      <td className="py-2.5 text-center font-bold">{item.quantity}</td>
                      <td className="py-2.5 text-right">₹{item.price}</td>
                      <td className="py-2.5 text-right font-bold">₹{item.price * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals Calculation */}
              <div className="border-t border-gray-200 pt-3 space-y-1.5 text-right text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal:</span>
                  <span className="font-semibold">₹{selectedInvoiceOrder.itemsPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Express Delivery:</span>
                  <span>{selectedInvoiceOrder.shippingPrice === 0 ? 'FREE' : `₹${selectedInvoiceOrder.shippingPrice}`}</span>
                </div>
                <div className="flex justify-between font-bold text-sm border-t border-gray-200 pt-2 text-tea-dark">
                  <span>Grand Total (Incl. 5% GST):</span>
                  <span className="text-tea-forest text-base font-bold">₹{selectedInvoiceOrder.totalPrice}</span>
                </div>
                <div className="flex justify-between text-[11px] text-gray-500 pt-1">
                  <span>Payment Mode & Status:</span>
                  <span className="font-bold text-gray-700">
                    {selectedInvoiceOrder.paymentMethod} ({selectedInvoiceOrder.isPaid ? 'PAID' : 'PENDING'})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: ORDER CANCELLATION */}
      {cancellingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setCancellingOrder(null)}
          />

          <div className="relative bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl z-10 space-y-4 text-xs animate-slide-up">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-serif font-bold text-base text-tea-dark">
                Cancel Order #{cancellingOrder.orderId}
              </h3>
              <button onClick={() => setCancellingOrder(null)} className="text-gray-400">
                <X size={18} />
              </button>
            </div>

            <p className="text-gray-600">
              Are you sure you want to cancel this order? This action will restore product inventory and cancel delivery dispatch.
            </p>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Reason for cancellation</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-300 focus:ring-1 focus:ring-tea-forest"
              >
                <option value="Change of delivery address">Change of delivery address</option>
                <option value="Ordered incorrect blend or size">Ordered incorrect blend or size</option>
                <option value="Delivery timeframe issue">Delivery timeframe issue</option>
                <option value="Found alternative product">Found alternative product</option>
                <option value="Other reason">Other reason</option>
              </select>
            </div>

            <div className="flex space-x-2 pt-2">
              <button
                type="button"
                disabled={isCancelling}
                onClick={handleConfirmCancel}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition disabled:opacity-50"
              >
                {isCancelling ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
              <button
                type="button"
                onClick={() => setCancellingOrder(null)}
                className="px-4 py-2.5 border border-gray-300 rounded-xl"
              >
                Keep Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: INSTANT UPI BALANCE PAYMENT */}
      {upiPaymentOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setUpiPaymentOrder(null)}
          />

          <div className="relative bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl z-10 space-y-4 text-center text-xs animate-slide-up">
            <div className="w-12 h-12 rounded-2xl bg-tea-mint text-tea-forest flex items-center justify-center mx-auto">
              <QrCode size={24} />
            </div>

            <h3 className="font-serif font-bold text-base text-tea-dark">
              Pay Balance via UPI
            </h3>
            <p className="text-gray-500">
              Clear remaining balance for Order <strong>#{upiPaymentOrder.orderId}</strong>
            </p>

            <div className="p-3 bg-tea-cream/80 rounded-2xl border border-tea-sage/20 space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-bold block">Amount to Pay</span>
              <span className="text-2xl font-serif font-bold text-tea-forest">
                ₹{upiPaymentOrder.remainingBalance > 0 ? upiPaymentOrder.remainingBalance : upiPaymentOrder.totalPrice}
              </span>
              <span className="text-[11px] text-gray-600 font-mono block">VPA: 8390092632@okbizaxis</span>
            </div>

            <a
              href={`https://wa.me/918390092632?text=Hello%20Tiranga%20Tea%20Team!%20I%20have%20transferred%20the%20balance%20of%20₹${upiPaymentOrder.remainingBalance || upiPaymentOrder.totalPrice}%20for%20order%20%23${upiPaymentOrder.orderId}.%20Please%20verify.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 emerald-gradient-bg text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 shadow-xs"
            >
              <MessageCircle size={15} />
              <span>Share Payment Screenshot on WhatsApp</span>
            </a>

            <button
              onClick={() => setUpiPaymentOrder(null)}
              className="text-gray-400 hover:text-gray-600 text-xs block mx-auto"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
