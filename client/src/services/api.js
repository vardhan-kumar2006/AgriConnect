const API_BASE = '/api';

// Helper for JWT & Fetch
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('agriconnect_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }
    return data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}

export const api = {
  // Auth
  getDemoAccounts: () => request('/auth/demo-accounts'),
  demoLogin: (roleOrUserId) => {
    const payload = typeof roleOrUserId === 'string' && roleOrUserId.startsWith('usr-')
      ? { userId: roleOrUserId }
      : { role: roleOrUserId };
    return request('/auth/demo-login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  login: (email, password) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
  register: (userData) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  resetPassword: (email, newPassword) => request('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ email, newPassword }),
  }),
  getMe: () => request('/auth/me'),

  // Intelligence
  getCrops: () => request('/intelligence/crops'),
  getCropDetail: (id) => request(`/intelligence/crops/${id}`),
  analyzeCropOpportunity: (params) => request('/intelligence/analyze', {
    method: 'POST',
    body: JSON.stringify(params),
  }),
  getMarketPrices: () => request('/intelligence/market-prices'),
  getCropMarketPrice: (cropId) => request(`/intelligence/market-prices/${cropId}`),
  getWeatherAlerts: (district) => request(`/intelligence/weather-alerts?district=${district || ''}`),

  // Marketplace Listings
  getListings: (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    return request(`/crops/listings?${query}`);
  },
  getListingById: (id) => request(`/crops/listings/${id}`),
  createListing: (listingData) => request('/crops/listings', {
    method: 'POST',
    body: JSON.stringify(listingData),
  }),
  updateListing: (id, updates) => request(`/crops/listings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  }),
  deleteListing: (id) => request(`/crops/listings/${id}`, {
    method: 'DELETE',
  }),

  // Orders
  getOrders: (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    return request(`/orders?${query}`);
  },
  createOrder: (orderData) => request('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),
  updateOrderStatus: (orderId, status, notes) => request(`/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, notes }),
  }),

  // Admin
  getAdminMetrics: () => request('/admin/metrics'),
};
