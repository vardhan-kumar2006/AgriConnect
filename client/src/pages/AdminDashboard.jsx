import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, ShoppingBag, CheckCircle2, TrendingUp, 
  BarChart3, UserCheck, Trash2, MapPin, DollarSign, Eye, AlertCircle, RefreshCw 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie 
} from 'recharts';
import { api } from '../services/api';

export default function AdminDashboard({ currentUser, activeTab, onTabChange }) {
  const [subTab, setSubTab] = useState('overview'); // 'overview' | 'users' | 'listings' | 'orders'
  const [metrics, setMetrics] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [allListings, setAllListings] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [metricsRes, listingsRes, ordersRes] = await Promise.all([
        api.getAdminMetrics(),
        api.getListings(),
        api.getOrders()
      ]);

      if (metricsRes.success) {
        setMetrics(metricsRes.metrics);
      }
      if (listingsRes.success) setAllListings(listingsRes.listings);
      if (ordersRes.success) setAllOrders(ordersRes.orders);

      // fetch users
      const usersRes = await fetch('/api/admin/users').then(r => r.json());
      if (usersRes.success) setUsersList(usersRes.users);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleToggleVerify = async (userId) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/verify`, { method: 'PATCH' }).then(r => r.json());
      if (res.success) {
        setUsersList(prev => prev.map(u => u.id === userId ? { ...u, verified: res.user.verified } : u));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteListing = async (id) => {
    if (window.confirm('Delete this listing from the marketplace?')) {
      try {
        await api.deleteListing(id);
        setAllListings(prev => prev.filter(l => l.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const COLORS = ['#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
              AgriConnect Admin Command Center 🛡️
            </h1>
            <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[11px] font-bold">
              Directorate Oversight
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Monitoring State Agricultural Mandis, Active Farmer Listings & Direct Procurement Orders
          </p>
        </div>

        <button
          onClick={fetchAdminData}
          className="card-3d px-4 py-2 text-xs font-bold text-slate-200 border-blue-500/30 flex items-center gap-2 hover:bg-slate-900"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Platform Data</span>
        </button>
      </div>

      {/* Internal Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-emerald-500/15">
        {[
          { id: 'overview', label: '📊 Platform Overview & Charts' },
          { id: 'users', label: `👥 User Management (${usersList.length})` },
          { id: 'listings', label: `🌾 Listings Moderation (${allListings.length})` },
          { id: 'orders', label: `📦 Transactions Feed (${allOrders.length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              subTab === tab.id
                ? 'bg-blue-500 text-slate-950 shadow-3d-sm scale-105'
                : 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-blue-950/30 border border-emerald-500/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4 KPI Overview Cards (Exact numbers requested in presentation slides 10, 14, 22) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Farmers */}
        <div className="card-3d p-5 border-emerald-500/30">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase">Registered Farmers</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-white font-display mt-2">
            {metrics?.overview?.totalFarmers || 248}
          </div>
          <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-semibold">
            <span>+14 this week</span>
            <span>•</span>
            <span>Peddapalli District</span>
          </div>
        </div>

        {/* Buyers */}
        <div className="card-3d-gold p-5 border-amber-500/30">
          <div className="flex items-center justify-between text-amber-300">
            <span className="text-[11px] font-bold uppercase">Commercial Buyers</span>
            <ShoppingBag className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-display mt-2">
            {metrics?.overview?.totalBuyers || 76}
          </div>
          <div className="text-xs text-amber-200/80 mt-1 flex items-center gap-1 font-semibold">
            <span>Wholesalers & Supermarkets</span>
          </div>
        </div>

        {/* Active Listings */}
        <div className="card-3d p-5 border-emerald-500/30">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase">Active Listings</span>
            <BarChart3 className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-teal-300 font-display mt-2">
            {metrics?.overview?.activeListings || 132}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Produce Available for Immediate Trade
          </div>
        </div>

        {/* Total Orders */}
        <div className="card-3d p-5 border-blue-500/30">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase">Orders & Enquiries</span>
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-300 font-display mt-2">
            {metrics?.overview?.totalOrders || 84}
          </div>
          <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-semibold">
            <span>92% Confirmation Rate</span>
          </div>
        </div>
      </div>

      {/* SUB-TAB 1: OVERVIEW & CHARTS */}
      {subTab === 'overview' && (
        <div className="space-y-8">
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Most Listed Crops Distribution */}
            <div className="card-3d p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-400" />
                  <span>Most Listed Crops Distribution</span>
                </h3>
                <span className="text-xs text-slate-400">Active listings</span>
              </div>

              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics?.cropDistribution || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a2e22" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0a1d13',
                        borderColor: '#10b981',
                        borderRadius: '0.75rem',
                        fontSize: '12px',
                        color: '#fff'
                      }}
                    />
                    <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]}>
                      {(metrics?.cropDistribution || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Regional Mandi Trading Volumes */}
            <div className="card-3d p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-amber-400" />
                  <span>Regional Mandi Trading Volume</span>
                </h3>
                <span className="text-xs text-slate-400">Quintals Traded</span>
              </div>

              <div className="space-y-3 pt-2">
                {(metrics?.mandiVolume || []).map((m, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-emerald-500/20 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">{m.mandi}</div>
                      <div className="text-[10px] text-slate-400">{m.orders} Direct Farmer Orders Processed</div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-amber-300 font-display">{m.volume}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: USER MANAGEMENT */}
      {subTab === 'users' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              Platform Users Directory ({usersList.length})
            </h2>
            <p className="text-xs text-slate-400">
              Manage farmer verification status and registered buyers
            </p>
          </div>

          <div className="card-3d overflow-hidden border-emerald-500/20">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900/90 text-[11px] font-bold text-slate-400 uppercase border-b border-emerald-500/20">
                  <tr>
                    <th className="p-3.5">User</th>
                    <th className="p-3.5">Role</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Details</th>
                    <th className="p-3.5">Verification</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-500/10">
                  {usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="p-3.5">
                        <div className="font-bold text-white">{u.name}</div>
                        <div className="text-[10px] text-slate-400">{u.email}</div>
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          u.role === 'farmer' ? 'bg-emerald-500/20 text-emerald-300' : u.role === 'buyer' ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="p-3.5">{u.location}</td>
                      <td className="p-3.5 text-[11px] text-slate-400">
                        {u.farmSize ? `Farm: ${u.farmSize} • ${u.soilType}` : u.company ? `${u.company}` : 'Govt Admin'}
                      </td>
                      <td className="p-3.5">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          u.verified ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${u.verified ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                          {u.verified ? 'Verified' : 'Unverified'}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => handleToggleVerify(u.id)}
                          className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-700 hover:border-emerald-400 text-slate-200"
                        >
                          Toggle Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: LISTINGS MODERATION */}
      {subTab === 'listings' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              All Marketplace Crop Listings ({allListings.length})
            </h2>
            <p className="text-xs text-slate-400">
              Admin review and moderation for agricultural quality compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allListings.map((l) => (
              <div key={l.id} className="card-3d p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-white">{l.cropName} ({l.variety})</span>
                    <span className="text-xs font-bold text-amber-300">₹{l.expectedPrice}/{l.unit}</span>
                  </div>
                  <div className="text-xs text-slate-300 mb-1">
                    Farmer: <strong className="text-white">{l.farmerName}</strong> ({l.district})
                  </div>
                  <div className="text-[11px] text-slate-400 mb-2">
                    Quantity: {l.quantity} {l.unit} • Grade: {l.qualityGrade} • Harvest: {l.harvestDate}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-emerald-500/15">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                    {l.status}
                  </span>
                  <button
                    onClick={() => handleDeleteListing(l.id)}
                    className="text-xs text-red-400 hover:text-red-300 font-semibold"
                  >
                    Delete Listing
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: TRANSACTIONS & ORDERS */}
      {subTab === 'orders' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              Platform Transaction & Orders Feed ({allOrders.length})
            </h2>
            <p className="text-xs text-slate-400">
              Live monitoring of farmer-buyer trade confirmations
            </p>
          </div>

          <div className="space-y-3">
            {allOrders.map((o) => (
              <div key={o.id} className="card-3d p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-300">#{o.id}</span>
                    <span className="text-sm font-bold text-white">
                      {o.buyerName} ➔ {o.farmerName}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Crop: <strong className="text-white">{o.cropName}</strong> • {o.quantity} {o.unit} @ ₹{o.offeredPrice}/{o.unit}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-black text-amber-300">₹{o.totalAmount.toLocaleString()}</div>
                    <div className="text-[10px] text-slate-400">{o.deliveryDate}</div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    o.status === 'Accepted' || o.status === 'Confirmed'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : o.status === 'Completed'
                      ? 'bg-blue-500/20 text-blue-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
