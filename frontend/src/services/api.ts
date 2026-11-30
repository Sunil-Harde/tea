const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Standard fetch wrapper with automatic JWT token attachment and error extraction 
 * 
 */
async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {},
  token?: string | null
): Promise<{ success: boolean; data?: T; message?: string; [key: string]: any }> {
  const url = `${API_BASE}${endpoint}`;

  console.log(url +": url running")
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  // If token is provided or stored in localStorage


  const activeToken =
    token ||
    (typeof window !== 'undefined'
      ? localStorage.getItem('tiranga_admin_token') || localStorage.getItem('tiranga_token')
     
      : null);

  if (activeToken) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${activeToken}`;
  }

  try {
    const res = await fetch(url, {
      ...options,
      headers,
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || `Request failed with status ${res.status}`);
    }
    return data;
  } catch (error: any) {
    console.error(`API Error on ${endpoint}:`, error.message);
    throw error;
  }
}

export const api = {
  // PRODUCTS
  getProducts: (params: Record<string, any> = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        query.append(key, String(val));
      }
    });
    return apiRequest(`/products?${query.toString()}`);
  },

  getProductBySlug: (slug: string) => apiRequest(`/products/slug/${slug}`),
  getBestSellers: () => apiRequest('/products/best-sellers'),
  getCombos: () => apiRequest('/products/combos'),
  addProductReview: (id: string, data: { rating: number; comment: string }) =>
    apiRequest(`/products/${id}/reviews`, { method: 'POST', body: JSON.stringify(data) }),

  // CATEGORIES
  getCategories: () => apiRequest('/categories'),

  // AUTH
  login: (credential: string, password: string) =>
    apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ credential, password }) }),

  adminLogin: (credential: string, password: string) =>
    apiRequest('/admin/login', {
      method: 'POST',
      body: JSON.stringify({
        credential,
        username: credential,
        email: credential,
        password,
      }),
    }),

  register: (data: { name: string; phone: string; email?: string; password?: string }) =>
    apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  requestOtp: (phone: string, channel: 'SMS' | 'WHATSAPP' = 'SMS') =>
    apiRequest('/auth/request-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, channel }),
    }),

  verifyOtp: (phone: string, otp: string, channel: 'SMS' | 'WHATSAPP' = 'SMS', name?: string) =>
    apiRequest('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, otp, channel, name }),
    }),

  getProfile: (token?: string) => apiRequest('/auth/profile', {}, token),
  updateProfile: (data: any) =>
    apiRequest('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
  addAddress: (address: any) =>
    apiRequest('/auth/addresses', { method: 'POST', body: JSON.stringify(address) }),
  deleteAddress: (id: string) => apiRequest(`/auth/addresses/${id}`, { method: 'DELETE' }),
  toggleWishlist: (productId: string) =>
    apiRequest('/auth/wishlist/toggle', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    }),

  // ORDERS
  createOrder: (orderData: any) =>
    apiRequest('/orders', { method: 'POST', body: JSON.stringify(orderData) }),

  getOrderById: (id: string) => apiRequest(`/orders/${id}`),

  trackOrder: (orderId: string, phone?: string) =>
    apiRequest('/orders/track', {
      method: 'POST',
      body: JSON.stringify({ orderId, phone }),
    }),

  getMyOrders: () => apiRequest('/orders/myorders'),
  getOrderWhatsAppLink: (id: string) => apiRequest(`/orders/${id}/whatsapp-link`),
  cancelOrder: (id: string, reason?: string) =>
    apiRequest(`/orders/${id}/cancel`, { method: 'PUT', body: JSON.stringify({ reason }) }),
  sendPaymentReminder: (id: string, notes?: string) =>
    apiRequest(`/orders/${id}/payment-reminder`, { method: 'POST', body: JSON.stringify({ notes }) }),

  // PAYMENTS
  createRazorpayOrder: (amount: number, receipt?: string) =>
    apiRequest('/payment/razorpay/create-order', {
      method: 'POST',
      body: JSON.stringify({ amount, receipt }),
    }),

  verifyRazorpayPayment: (payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    customOrderId?: string;
  }) => apiRequest('/payment/razorpay/verify', { method: 'POST', body: JSON.stringify(payload) }),

  submitUpiPayment: (orderId: string, upiTxnId: string, upiApp: string) =>
    apiRequest('/payment/upi/submit', {
      method: 'POST',
      body: JSON.stringify({ orderId, upiTxnId, upiApp }),
    }),

  // SETTINGS
  getSettings: () => apiRequest('/settings'),
  updateSettings: (data: any) =>
    apiRequest('/settings', { method: 'PUT', body: JSON.stringify(data) }),

  // ADMIN
  getAdminOverview: () => apiRequest('/admin/overview'),
  getAdminOrders: (params: Record<string, any> = {}) => {
    const q = new URLSearchParams(params).toString();
    return apiRequest(`/admin/orders?${q}`);
  },
  updateOrderStatus: (id: string, data: any) =>
    apiRequest(`/admin/orders/${id}/status`, { method: 'PUT', body: JSON.stringify(data) }),
  createProduct: (data: any) =>
    apiRequest('/admin/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id: string, data: any) =>
    apiRequest(`/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id: string) => apiRequest(`/admin/products/${id}`, { method: 'DELETE' }),
  getAdminCustomers: () => apiRequest('/admin/customers'),
  getPendingPayments: () => apiRequest('/admin/pending-payments'),
};
