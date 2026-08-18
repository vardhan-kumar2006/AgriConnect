import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');

// Load structured datasets
let cropsKnowledge = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'cropsKnowledge.json'), 'utf8'));
let marketPrices = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'marketPrices.json'), 'utf8'));
let seedData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'seedData.json'), 'utf8'));

// State storage
let users = [...seedData.users];
let listings = [...seedData.listings];
let orders = [...seedData.orders];
let weatherAlerts = [...seedData.weatherAlerts];

export const db = {
  // Crop Knowledge Base
  getCrops: () => cropsKnowledge,
  getCropById: (id) => cropsKnowledge.find(c => c.id === id || c.name.toLowerCase() === id.toLowerCase()),

  // Market Prices & Trends
  getMarketPrices: () => marketPrices,
  getCropMarketPrice: (cropId) => {
    return marketPrices.prices[cropId] || null;
  },

  // Users
  getUsers: () => users,
  findUserByEmail: (email) => users.find(u => u.email.toLowerCase() === email.toLowerCase()),
  findUserById: (id) => users.find(u => u.id === id),
  createUser: (userData) => {
    const newUser = {
      id: `usr-${Date.now()}`,
      verified: true,
      createdAt: new Date().toISOString(),
      ...userData
    };
    users.push(newUser);
    return newUser;
  },

  updateUserPassword: (email, newPassword) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      user.password = newPassword;
      return user;
    }
    return null;
  },

  // Crop Listings
  getListings: (filter = {}) => {
    let result = [...listings];
    if (filter.farmerId) {
      result = result.filter(l => l.farmerId === filter.farmerId);
    }
    if (filter.cropName) {
      result = result.filter(l => l.cropName.toLowerCase().includes(filter.cropName.toLowerCase()));
    }
    if (filter.district) {
      result = result.filter(l => l.district.toLowerCase() === filter.district.toLowerCase());
    }
    if (filter.status) {
      result = result.filter(l => l.status === filter.status);
    }
    if (filter.maxPrice) {
      result = result.filter(l => l.expectedPrice <= Number(filter.maxPrice));
    }
    return result;
  },

  getListingById: (id) => listings.find(l => l.id === id),

  createListing: (listingData) => {
    const newListing = {
      id: `list-${Date.now()}`,
      status: 'Active',
      views: 0,
      enquiriesCount: 0,
      createdAt: new Date().toISOString(),
      ...listingData
    };
    listings.unshift(newListing);
    return newListing;
  },

  updateListing: (id, updates) => {
    const index = listings.findIndex(l => l.id === id);
    if (index !== -1) {
      listings[index] = { ...listings[index], ...updates };
      return listings[index];
    }
    return null;
  },

  deleteListing: (id) => {
    const initialLen = listings.length;
    listings = listings.filter(l => l.id !== id);
    return listings.length < initialLen;
  },

  // Orders
  getOrders: (filter = {}) => {
    let result = [...orders];
    if (filter.farmerId) {
      result = result.filter(o => o.farmerId === filter.farmerId);
    }
    if (filter.buyerId) {
      result = result.filter(o => o.buyerId === filter.buyerId);
    }
    if (filter.status) {
      result = result.filter(o => o.status === filter.status);
    }
    return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  getOrderById: (id) => orders.find(o => o.id === id),

  createOrder: (orderData) => {
    const newOrder = {
      id: `ord-${Date.now()}`,
      status: 'Pending',
      quantityDeducted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...orderData
    };
    orders.unshift(newOrder);

    // increment enquiry count on listing
    const listing = listings.find(l => l.id === orderData.listingId);
    if (listing) {
      listing.enquiriesCount = (listing.enquiriesCount || 0) + 1;
    }

    return newOrder;
  },

  updateOrderStatus: (orderId, status, notes = '') => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      if (notes) order.notes = notes;
      order.updatedAt = new Date().toISOString();

      // Deduct available quantity from listing when Farmer Accepts or Confirms order
      if ((status === 'Accepted' || status === 'Confirmed') && !order.quantityDeducted) {
        const listing = listings.find(l => l.id === order.listingId);
        if (listing) {
          const oldQty = listing.quantity;
          listing.quantity = Math.max(0, listing.quantity - (order.quantity || 0));
          if (listing.quantity === 0) {
            listing.status = 'Sold Out';
          }
          order.quantityDeducted = true;
          console.log(`[AgriConnect] Stock decremented for listing ${listing.id} (${listing.cropName}): ${oldQty} -> ${listing.quantity} ${listing.unit}`);
        }
      }

      return order;
    }
    return null;
  },

  // Weather Alerts
  getWeatherAlerts: (district) => {
    if (!district) return weatherAlerts;
    return weatherAlerts.filter(w => !w.district || w.district.toLowerCase() === district.toLowerCase());
  },

  // Admin Metrics
  getAdminMetrics: () => {
    const totalFarmers = users.filter(u => u.role === 'farmer').length + 246; // Demo scaled baseline
    const totalBuyers = users.filter(u => u.role === 'buyer').length + 73;
    const activeListings = listings.filter(l => l.status === 'Active').length + 125;
    const totalOrders = orders.length + 81;

    // Crop distribution
    const cropDistribution = [
      { name: 'Tomato', count: 38, avgPrice: '₹25/kg' },
      { name: 'Paddy', count: 45, avgPrice: '₹24.5/kg' },
      { name: 'Cotton', count: 28, avgPrice: '₹73/kg' },
      { name: 'Maize', count: 24, avgPrice: '₹22/kg' },
      { name: 'Chilli', count: 18, avgPrice: '₹185/kg' },
      { name: 'Groundnut', count: 15, avgPrice: '₹68/kg' }
    ];

    // Market volume
    const mandiVolume = [
      { mandi: 'Peddapalli Mandi', volume: '14,200 Qtl', orders: 42 },
      { mandi: 'Karimnagar APMC', volume: '22,400 Qtl', orders: 68 },
      { mandi: 'Warangal Terminal', volume: '31,800 Qtl', orders: 94 },
      { mandi: 'Bowenpally Hyd', volume: '48,100 Qtl', orders: 128 }
    ];

    return {
      overview: {
        totalFarmers,
        totalBuyers,
        activeListings,
        totalOrders
      },
      cropDistribution,
      mandiVolume,
      recentOrders: orders.slice(0, 5),
      recentListings: listings.slice(0, 5)
    };
  }
};
