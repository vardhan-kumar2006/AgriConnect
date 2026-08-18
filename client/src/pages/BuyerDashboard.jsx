import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, ShoppingBag, MapPin, Calendar, CheckCircle2, 
  Sparkles, DollarSign, ArrowUpRight, Clock, ShieldCheck, Tag, Eye, ChevronRight, Phone 
} from 'lucide-react';
import { api } from '../services/api';
import { getCropImage } from '../utils/cropImages';
import BuyerOrderModal from '../components/BuyerOrderModal';

export default function BuyerDashboard({ currentUser, activeTab, onTabChange }) {
  const [subTab, setSubTab] = useState('marketplace'); // 'marketplace' | 'orders'
  const [listings, setListings] = useState([]);
  const [buyerOrders, setBuyerOrders] = useState([]);
  const [selectedListing, setSelectedListing] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(250);
  const [qualityGrade, setQualityGrade] = useState('All');

  // Sync with top navbar
  useEffect(() => {
    if (activeTab === 'buyer-orders') setSubTab('orders');
    else if (activeTab === 'buyer-marketplace') setSubTab('marketplace');
  }, [activeTab]);

  const loadData = async () => {
    try {
      setLoading(true);
      const buyerId = currentUser?.id || 'usr-buyer-lakshmi';
      const [listingsRes, ordersRes] = await Promise.all([
        api.getListings(),
        api.getOrders({ buyerId })
      ]);

      if (listingsRes.success) setListings(listingsRes.listings);
      if (ordersRes.success) setBuyerOrders(ordersRes.orders);
    } catch (err) {
      console.error('Failed to load buyer data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentUser]);

  const handleOrderSuccess = (newOrder) => {
    setBuyerOrders(prev => [newOrder, ...prev]);
    setSubTab('orders');
  };

  // Filter logic
  const filteredListings = listings.filter((item) => {
    const matchesSearch = item.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.variety?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDistrict = selectedDistrict === 'All' || item.district?.toLowerCase() === selectedDistrict.toLowerCase();
    const matchesCategory = selectedCategory === 'All' || item.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesPrice = item.expectedPrice <= maxPrice;
    const matchesGrade = qualityGrade === 'All' || item.qualityGrade?.includes(qualityGrade);

    return matchesSearch && matchesDistrict && matchesCategory && matchesPrice && matchesGrade;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Welcome Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
              {currentUser?.company || currentUser?.name || 'Sri Lakshmi Traders'} 🏢
            </h1>
            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold">
              Verified Bulk Buyer
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Category: <span className="text-amber-400 font-semibold">{currentUser?.businessType || 'Wholesale Mandi Merchant'}</span> • Location: <span className="text-amber-400 font-semibold">{currentUser?.location || 'Peddapalli / Karimnagar'}</span> • Direct Farm Procurement
          </p>
        </div>

        {/* Action / Tracker badge */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSubTab('orders')}
            className="card-3d px-4 py-2 text-xs font-bold text-slate-200 border-amber-500/30 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>Active Enquiries ({buyerOrders.length})</span>
          </button>
        </div>
      </div>

      {/* Internal Sub-Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-emerald-500/15">
        {[
          { id: 'marketplace', label: `🌾 Browse Farm Listings (${filteredListings.length})` },
          { id: 'orders', label: `📦 My Orders & Enquiries (${buyerOrders.length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              subTab === tab.id
                ? 'bg-amber-500 text-slate-950 shadow-3d-sm scale-105'
                : 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-amber-950/30 border border-emerald-500/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: BROWSE PRODUCE MARKETPLACE */}
      {subTab === 'marketplace' && (
        <div className="space-y-6">
          {/* Header Bar: Find Fresh Crops Directly From Farmers */}
          <div className="relative overflow-hidden rounded-3xl p-6 bg-gradient-to-r from-[#191408] via-[#101c14] to-slate-950 border border-amber-500/25 shadow-3d-md">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Direct Farmer-To-Buyer Marketplace
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white mt-0.5">
                Find Fresh Crops Directly From Farmers
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Filter verified farmer harvests by location, quality grade, quantity, and transparent prices. Call farmers directly to negotiate before placing orders!
              </p>
            </div>
          </div>

          {/* Search & Multi-Filter Controls */}
          <div className="card-3d p-5 border-emerald-500/25 shadow-3d-md space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Search Bar */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Search Crop / Variety
                </label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search crop (e.g. Tomato, Chilli)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-900/90 border border-emerald-500/20 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* District Filter */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  District / Location
                </label>
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="w-full bg-[#071910] border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="All">All Districts</option>
                  <option value="Peddapalli">Peddapalli (Local)</option>
                  <option value="Warangal">Warangal</option>
                  <option value="Karimnagar">Karimnagar</option>
                  <option value="Nizamabad">Nizamabad</option>
                  <option value="Adilabad">Adilabad</option>
                </select>
              </div>

              {/* Quality Grade Filter */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Quality Grade
                </label>
                <select
                  value={qualityGrade}
                  onChange={(e) => setQualityGrade(e.target.value)}
                  className="w-full bg-[#071910] border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="All">All Quality Grades</option>
                  <option value="Grade A+">Grade A+ (Export)</option>
                  <option value="Grade A">Grade A (Premium)</option>
                  <option value="Organic">Organic Only</option>
                </select>
              </div>

              {/* Max Price Slider */}
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase text-slate-400 mb-1">
                  <span>Max Price:</span>
                  <span className="text-amber-300">₹{maxPrice} / kg</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="250"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-emerald-500/15">
              {['All', 'Vegetable', 'Cereal', 'Oilseed', 'Spice', 'Cash Crop'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'text-slate-400 hover:text-white bg-slate-900/60'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Produce Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.length === 0 ? (
              <div className="col-span-3 card-3d p-12 text-center text-slate-400">
                <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30 text-amber-400" />
                <h3 className="text-base font-bold text-white mb-1">No Crop Listings Match Your Filter</h3>
                <p className="text-xs">Try broadening your search or resetting the price filter.</p>
              </div>
            ) : (
              filteredListings.map((listing) => (
                <div
                  key={listing.id}
                  className="card-3d p-5 flex flex-col justify-between group hover:scale-[1.02] transition-all duration-200"
                >
                  <div>
                    {/* Image Header with Badge */}
                    <div className="relative rounded-2xl overflow-hidden h-44 mb-4 border border-emerald-500/25 shadow-3d-sm">
                      <img
                        src={getCropImage(listing.cropName, listing.image)}
                        alt={listing.cropName}
                        onError={(e) => { e.target.src = getCropImage(listing.cropName); }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/80 text-white backdrop-blur-md">
                        {listing.category}
                      </span>
                      {listing.organic && (
                        <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-slate-950">
                          🌿 Organic
                        </span>
                      )}
                    </div>

                    {/* Title & Price */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-lg font-bold font-display text-white group-hover:text-amber-300 transition-colors">
                          {listing.cropName}
                        </h3>
                        <div className="text-xs text-slate-400">{listing.variety}</div>
                      </div>

                      <div className="text-right">
                        <div className="text-xl font-extrabold text-amber-300 font-display">
                          ₹{listing.expectedPrice} <span className="text-xs font-normal text-slate-400">/{listing.unit}</span>
                        </div>
                        <div className="text-[10px] text-emerald-400 font-medium">
                          Mandi Avg: ₹{listing.nearbyMandiPrice}
                        </div>
                      </div>
                    </div>

                    {/* Quality & Quantity Row */}
                    <div className="grid grid-cols-2 gap-2 my-3 p-2.5 rounded-xl bg-slate-900/60 border border-emerald-500/15 text-[11px]">
                      <div>
                        <span className="text-slate-400 block">Available Qty:</span>
                        <span className="font-bold text-white">{listing.quantity} {listing.unit}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Harvest Date:</span>
                        <span className="font-bold text-white">{listing.harvestDate}</span>
                      </div>
                    </div>

                    {/* Farmer Verification & Direct Contact Number Card */}
                    <div className="space-y-2 p-3 bg-emerald-950/40 rounded-xl border border-emerald-500/25 mb-3">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-300">Farmer: <strong className="text-white">{listing.farmerName}</strong></span>
                          {listing.farmerVerified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-emerald-400" />
                          <span>{listing.district}</span>
                        </div>
                      </div>

                      {/* Direct Call to Farmer */}
                      <a
                        href={`tel:${listing.farmerPhone || '+91 98765 43210'}`}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Call Farmer: {listing.farmerPhone || '+91 98765 43210'}</span>
                      </a>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2 mb-4">
                      {listing.description}
                    </p>
                  </div>

                  {/* Order Button */}
                  <button
                    onClick={() => {
                      setSelectedListing(listing);
                      setIsOrderModalOpen(true);
                    }}
                    className="w-full btn-3d-gold py-2.5 rounded-xl text-xs font-bold text-slate-950 flex items-center justify-center gap-2 shadow-3d-sm"
                  >
                    <span>Send Purchase Proposal / Order</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: MY ORDERS & ENQUIRIES TRACKER */}
      {subTab === 'orders' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              My Procurement Enquiries & Order Tracking ({buyerOrders.length})
            </h2>
            <p className="text-xs text-slate-400">
              Live status progression from enquiry proposal to farmer confirmation
            </p>
          </div>

          <div className="space-y-4">
            {buyerOrders.length === 0 ? (
              <div className="card-3d p-10 text-center text-slate-400">
                <ShoppingBag className="w-10 h-10 mx-auto mb-2 opacity-30 text-amber-400" />
                <p className="text-sm">You haven't placed any order requests yet.</p>
              </div>
            ) : (
              buyerOrders.map((order) => {
                const steps = ['Pending', 'Accepted', 'Confirmed', 'Completed'];
                const currentStepIdx = steps.indexOf(order.status) !== -1 ? steps.indexOf(order.status) : 0;

                return (
                  <div key={order.id} className="card-3d p-6 border-amber-500/30 space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-emerald-500/20">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300">
                            Order #{order.id}
                          </span>
                          <span className="text-sm font-bold text-white">
                            {order.quantity} {order.unit} of {order.cropName}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-3">
                          <span>Farmer: <strong className="text-white">{order.farmerName}</strong></span>
                          <span>•</span>
                          <span>Delivery: <strong className="text-white">{order.deliveryDate}</strong> ({order.deliveryTime || 'Morning 08:00 AM - 12:00 PM'})</span>
                          {order.farmerPhone && (
                            <>
                              <span>•</span>
                              <a href={`tel:${order.farmerPhone}`} className="text-emerald-400 hover:underline font-bold flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                <span>{order.farmerPhone}</span>
                              </a>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-xs text-slate-400">Total Order Value:</div>
                        <div className="text-xl font-black text-amber-300 font-display">
                          ₹{order.totalAmount.toLocaleString()}
                        </div>
                        <div className="text-[10px] text-emerald-400 font-semibold">
                          @ ₹{order.offeredPrice}/{order.unit}
                        </div>
                      </div>
                    </div>

                    {/* Order Status Stepper Bar */}
                    <div className="pt-2">
                      <div className="text-[11px] font-bold uppercase text-slate-400 mb-2">
                        Order Lifecycle Status:
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center">
                        {steps.map((step, idx) => {
                          const isDone = idx <= currentStepIdx;
                          const isCurrent = idx === currentStepIdx;

                          return (
                            <div key={step} className="space-y-1.5">
                              <div className={`h-2 rounded-full transition-all ${
                                isDone
                                  ? isCurrent
                                    ? 'bg-amber-400 animate-pulse'
                                    : 'bg-emerald-500'
                                  : 'bg-slate-800'
                              }`} />
                              <div className={`text-[11px] font-bold ${
                                isCurrent
                                  ? 'text-amber-300'
                                  : isDone
                                  ? 'text-emerald-400'
                                  : 'text-slate-500'
                              }`}>
                                {step}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {order.notes && (
                      <div className="text-xs text-slate-300 p-3 rounded-xl bg-slate-900/60 border border-slate-700/40">
                        <span className="text-slate-400 font-semibold">Notes: </span>
                        {order.notes}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Buyer Order Modal */}
      <BuyerOrderModal
        listing={selectedListing}
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        currentUser={currentUser}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
}
