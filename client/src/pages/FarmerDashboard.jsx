import React, { useState, useEffect } from 'react';
import { 
  Sprout, Sparkles, TrendingUp, DollarSign, CloudRain, PlusCircle, 
  ShoppingBag, CheckCircle2, XCircle, Clock, AlertTriangle, Eye, Trash2, ArrowUpRight, Phone, MapPin, Building2, User
} from 'lucide-react';
import { api } from '../services/api';
import { getCropImage } from '../utils/cropImages';
import CropIntelligenceView from '../components/CropIntelligenceView';
import MarketPricesView from '../components/MarketPricesView';
import AddCropModal from '../components/AddCropModal';

export default function FarmerDashboard({ currentUser, activeTab, onTabChange }) {
  const [subTab, setSubTab] = useState('overview'); // 'overview' | 'intelligence' | 'market-prices' | 'my-listings' | 'orders'
  const [myListings, setMyListings] = useState([]);
  const [farmerOrders, setFarmerOrders] = useState([]);
  const [weatherAlerts, setWeatherAlerts] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [prefillCrop, setPrefillCrop] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sync with top navbar tab if clicked
  useEffect(() => {
    if (activeTab === 'crop-intelligence') setSubTab('intelligence');
    else if (activeTab === 'market-prices') setSubTab('market-prices');
    else if (activeTab === 'farmer-listings') setSubTab('my-listings');
    else if (activeTab === 'farmer-orders') setSubTab('orders');
    else if (activeTab === 'farmer-dashboard') setSubTab('overview');
  }, [activeTab]);

  const loadFarmerData = async () => {
    try {
      setLoading(true);
      const farmerId = currentUser?.id || 'usr-farmer-ramesh';
      const [listingsRes, ordersRes, weatherRes] = await Promise.all([
        api.getListings({ farmerId }),
        api.getOrders({ farmerId }),
        api.getWeatherAlerts(currentUser?.district || 'Peddapalli')
      ]);

      if (listingsRes.success) setMyListings(listingsRes.listings);
      if (ordersRes.success) setFarmerOrders(ordersRes.orders);
      if (weatherRes.success) setWeatherAlerts(weatherRes.alerts);
    } catch (err) {
      console.error('Failed to load farmer data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFarmerData();
  }, [currentUser]);

  const handleListingCreated = (newListing) => {
    setMyListings(prev => [newListing, ...prev]);
    setSubTab('my-listings');
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      const res = await api.updateOrderStatus(orderId, status, `Farmer updated status to ${status}`);
      if (res.success) {
        setFarmerOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteListing = async (id) => {
    if (window.confirm('Are you sure you want to remove this crop listing?')) {
      try {
        await api.deleteListing(id);
        setMyListings(prev => prev.filter(l => l.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleListFromIntelligence = (crop) => {
    setPrefillCrop(crop);
    setIsAddModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Welcome Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
              Good Morning, {currentUser?.name || 'Ramesh Kumar'} 🌾
            </h1>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
              Verified Farmer
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Farm: <span className="text-emerald-400 font-semibold">{currentUser?.farmSize || '4.5 Acres'}</span> • Soil: <span className="text-emerald-400 font-semibold">{currentUser?.soilType || 'Black Soil'}</span> • Location: <span className="text-emerald-400 font-semibold">{currentUser?.location || 'Peddapalli, Telangana'}</span>
          </p>
        </div>

        {/* Quick Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setPrefillCrop(null);
              setIsAddModalOpen(true);
            }}
            className="btn-3d-emerald px-4 py-2.5 rounded-xl font-bold text-xs text-white flex items-center gap-2 shadow-3d-md"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Crop Listing</span>
          </button>
        </div>
      </div>

      {/* Internal Sub-Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-emerald-500/15">
        {[
          { id: 'overview', label: '📊 Dashboard Overview' },
          { id: 'intelligence', label: '🧠 Seasonal Crop Intelligence' },
          { id: 'market-prices', label: '📈 Mandi Price Rates' },
          { id: 'my-listings', label: `🌾 My Listings (${myListings.length})` },
          { id: 'orders', label: `📥 Buyer Enquiries (${farmerOrders.length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              subTab === tab.id
                ? 'bg-emerald-500 text-slate-950 shadow-3d-sm scale-105'
                : 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-emerald-950/40 border border-emerald-500/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {subTab === 'overview' && (
        <div className="space-y-8">
          {/* Section: Today's Agricultural Intelligence (Exact 4 Cards from Project Blueprint) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold font-display text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Today's Agricultural Intelligence (Peddapalli / Kharif Season)</span>
              </h2>
              <span className="text-xs text-emerald-400 font-semibold cursor-pointer hover:underline" onClick={() => setSubTab('intelligence')}>
                View Full Engine →
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: Top Crop Opportunity */}
              <div className="card-3d-gold p-5 border-amber-500/30">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-300 uppercase">Top Opportunity</span>
                  <span className="text-lg">🍅</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-display mt-1">
                  Tomato — High
                </div>
                <div className="text-xs text-amber-200/80 mt-1">
                  Suitability: 88% • Opportunity: 5/5 ⭐
                </div>
              </div>

              {/* Card 2: Market Trend */}
              <div className="card-3d p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Market Trend</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-extrabold text-emerald-400 font-display mt-1">
                  Rising (+14.2%)
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Strong vegetable spot demand
                </div>
              </div>

              {/* Card 3: Best Observed Price */}
              <div className="card-3d p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Best Observed Rate</span>
                  <DollarSign className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-extrabold text-amber-300 font-display mt-1">
                  ₹28 / kg
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Nearby Mandi Avg: ₹25/kg
                </div>
              </div>

              {/* Card 4: Harvest Weather Alert */}
              <div className="card-3d p-5 bg-gradient-to-br from-[#1d170a] to-[#120f07] border-amber-500/30">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-300 uppercase">Weather Advisory</span>
                  <CloudRain className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-sm font-extrabold text-amber-300 font-display mt-1">
                  Rain Expected Aug 24–25
                </div>
                <div className="text-[11px] text-amber-200/70 mt-1">
                  Consider early harvest for tomato
                </div>
              </div>
            </div>
          </div>

          {/* Contextual Weather Harvest Warning Banner */}
          {weatherAlerts.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 flex items-start gap-3.5 shadow-3d-sm">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-2">
                  <span>{weatherAlerts[0].title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20">Action Required</span>
                </div>
                <p className="text-xs text-amber-100/80 mt-1">
                  {weatherAlerts[0].message}
                </p>
                <div className="text-[11px] text-emerald-400 font-semibold mt-2">
                  💡 Recommendation: {weatherAlerts[0].actionRecommendation}
                </div>
              </div>
            </div>
          )}

          {/* Quick Snapshot: My Active Listings & Recent Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Active Crop Listings */}
            <div className="card-3d p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-emerald-400" />
                  <span>My Active Crop Listings ({myListings.length})</span>
                </h3>
                <button
                  onClick={() => setSubTab('my-listings')}
                  className="text-xs text-emerald-400 hover:underline font-semibold"
                >
                  Manage All →
                </button>
              </div>

              <div className="space-y-3">
                {myListings.slice(0, 3).map((l) => (
                  <div key={l.id} className="p-3 rounded-xl bg-slate-900/60 border border-emerald-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={l.image} alt={l.cropName} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <div className="text-xs font-bold text-white">{l.cropName} ({l.variety})</div>
                        <div className="text-[10px] text-slate-400">
                          {l.quantity} {l.unit} • Expected: ₹{l.expectedPrice}/{l.unit} • Harvest: {l.harvestDate}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                        {l.status}
                      </span>
                      <div className="text-[10px] text-slate-400 mt-1">
                        {l.enquiriesCount || 0} Enquiries
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Incoming Buyer Enquiries */}
            <div className="card-3d p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Recent Buyer Enquiries & Orders ({farmerOrders.length})</span>
                </h3>
                <button
                  onClick={() => setSubTab('orders')}
                  className="text-xs text-amber-400 hover:underline font-semibold"
                >
                  View All Orders →
                </button>
              </div>

              <div className="space-y-3">
                {farmerOrders.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No active enquiries yet.</p>
                ) : (
                  farmerOrders.slice(0, 3).map((o) => (
                    <div key={o.id} className="p-3 rounded-xl bg-slate-900/60 border border-emerald-500/20 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span>{o.buyerName}</span>
                          <span className="text-[10px] text-slate-400">wants {o.cropName}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {o.quantity} {o.unit} @ ₹{o.offeredPrice}/{o.unit} = <span className="text-emerald-400 font-bold">₹{o.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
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
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CROP INTELLIGENCE */}
      {subTab === 'intelligence' && (
        <CropIntelligenceView
          initialLocation={currentUser?.district || 'Peddapalli'}
          onListCrop={handleListFromIntelligence}
        />
      )}

      {/* TAB 3: MARKET PRICES */}
      {subTab === 'market-prices' && (
        <MarketPricesView
          onNavigateToListing={(cropName) => {
            setPrefillCrop({ name: cropName });
            setIsAddModalOpen(true);
          }}
        />
      )}

      {/* TAB 4: MY LISTINGS */}
      {subTab === 'my-listings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold font-display text-white">
                My Crop Listings ({myListings.length})
              </h2>
              <p className="text-xs text-slate-400">
                Produce published directly to wholesale and retail buyers
              </p>
            </div>

            <button
              onClick={() => {
                setPrefillCrop(null);
                setIsAddModalOpen(true);
              }}
              className="btn-3d-emerald px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Add Crop Listing</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {myListings.map((listing) => (
              <div key={listing.id} className="card-3d p-5 flex flex-col justify-between">
                <div>
                  <div className="relative rounded-xl overflow-hidden h-36 mb-3 border border-emerald-500/20">
                    <img
                      src={getCropImage(listing.cropName, listing.image)}
                      alt={listing.cropName}
                      onError={(e) => { e.target.src = getCropImage(listing.cropName); }}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/80 text-white backdrop-blur-md">
                      {listing.category}
                    </span>
                    <span className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-slate-950">
                      {listing.status}
                    </span>
                  </div>

                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white">{listing.cropName}</h3>
                      <div className="text-xs text-slate-400">{listing.variety} • {listing.qualityGrade}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-extrabold text-amber-300 font-display">
                        ₹{listing.expectedPrice} <span className="text-[10px] text-slate-400">/{listing.unit}</span>
                      </div>
                      <div className="text-[10px] text-emerald-400">
                        Mandi: ₹{listing.nearbyMandiPrice}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 my-3 text-[11px] bg-slate-900/60 p-2.5 rounded-xl border border-emerald-500/15">
                    <div>
                      <span className="text-slate-400">Quantity: </span>
                      <span className="font-bold text-white">{listing.quantity} {listing.unit}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Harvest: </span>
                      <span className="font-bold text-white">{listing.harvestDate}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 mb-4">
                    {listing.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-emerald-500/15">
                  <div className="text-xs text-slate-400 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{listing.views || 48} Views</span>
                    <span>•</span>
                    <span className="text-amber-400 font-bold">{listing.enquiriesCount || 0} Enquiries</span>
                  </div>

                  <button
                    onClick={() => handleDeleteListing(listing.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: BUYER ENQUIRIES & ORDERS */}
      {subTab === 'orders' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              Incoming Buyer Enquiries & Orders ({farmerOrders.length})
            </h2>
            <p className="text-xs text-slate-400">
              Direct enquiries and purchase requests from verified traders and supermarkets
            </p>
          </div>

          <div className="space-y-4">
            {farmerOrders.map((order) => {
              const isPending = order.status === 'Pending';
              const isAccepted = order.status === 'Accepted';

              return (
                <div key={order.id} className="card-3d p-6 flex flex-col gap-5 border-emerald-500/30">
                  {/* Order Header Row */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        Order #{order.id}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        order.status === 'Accepted' || order.status === 'Confirmed'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : order.status === 'Completed'
                          ? 'bg-blue-500/20 text-blue-300'
                          : 'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        Status: {order.status}
                      </span>
                      <span className="text-sm font-bold text-white">
                        {order.quantity} {order.unit} of {order.cropName}
                      </span>
                    </div>

                    {/* Order Value */}
                    <div className="text-right shrink-0">
                      <div className="text-xl font-black text-amber-300 font-display">₹{order.totalAmount.toLocaleString()}</div>
                      <div className="text-[10px] text-emerald-400 font-semibold">@ ₹{order.offeredPrice}/{order.unit}</div>
                    </div>
                  </div>

                  {/* Two-column: Buyer Details + Delivery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Buyer Contact Details Card */}
                    <div className="p-3.5 rounded-2xl bg-amber-950/25 border border-amber-500/25 space-y-2">
                      <div className="text-[10px] font-bold uppercase text-amber-400 mb-1.5">📦 Buyer / Trader Details</div>

                      <div className="flex items-center gap-1.5 text-xs">
                        <User className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        <span className="text-slate-300">Name: <strong className="text-white">{order.buyerName || order.buyerCompany || 'Buyer'}</strong></span>
                      </div>

                      {order.buyerCompany && order.buyerName !== order.buyerCompany && (
                        <div className="flex items-center gap-1.5 text-xs">
                          <Building2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          <span className="text-slate-300">Company: <strong className="text-white">{order.buyerCompany}</strong></span>
                        </div>
                      )}

                      {order.buyerBusinessType && (
                        <div className="flex items-center gap-1.5 text-xs">
                          <ShoppingBag className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          <span className="text-slate-300">Type: <strong className="text-white">{order.buyerBusinessType}</strong></span>
                        </div>
                      )}

                      {order.buyerPhone && (
                        <a
                          href={`tel:${order.buyerPhone}`}
                          className="flex items-center gap-2 w-full py-1.5 px-2.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/35 text-amber-200 text-[11px] font-bold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-amber-400" />
                          <span>Call Buyer: {order.buyerPhone}</span>
                        </a>
                      )}
                    </div>

                    {/* Delivery Details Card */}
                    <div className="p-3.5 rounded-2xl bg-emerald-950/25 border border-emerald-500/25 space-y-2">
                      <div className="text-[10px] font-bold uppercase text-emerald-400 mb-1.5">🚚 Delivery Details</div>

                      <div className="flex items-center gap-1.5 text-xs">
                        <Clock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                        <span className="text-slate-300">Date: <strong className="text-white">{order.deliveryDate}</strong></span>
                      </div>

                      {order.deliveryTime && (
                        <div className="flex items-center gap-1.5 text-xs">
                          <Clock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                          <span className="text-slate-300">Time Slot: <strong className="text-white">{order.deliveryTime}</strong></span>
                        </div>
                      )}

                      {order.deliveryLocation && (
                        <div className="flex items-start gap-1.5 text-xs">
                          <MapPin className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" />
                          <span className="text-slate-300">Deliver To: <strong className="text-white">{order.deliveryLocation}</strong></span>
                        </div>
                      )}

                      {order.notes && (
                        <div className="text-[11px] text-slate-400 italic pt-1 border-t border-emerald-500/15">
                          "{order.notes}"
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions for Farmer */}
                  <div className="flex items-center gap-3 justify-end pt-2 border-t border-emerald-500/15">
                    {isPending && (
                      <>
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'Rejected')}
                          className="px-4 py-2 rounded-xl text-xs font-bold text-rose-300 hover:text-white bg-rose-950/40 border border-rose-500/30"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'Accepted')}
                          className="btn-3d-emerald px-5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Accept & Deduct Stock</span>
                        </button>
                      </>
                    )}

                    {isAccepted && (
                      <button
                        onClick={() => handleUpdateOrderStatus(order.id, 'Confirmed')}
                        className="btn-3d-emerald px-5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm Logistics & Ready</span>
                      </button>
                    )}

                    {order.status === 'Confirmed' && (
                      <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Order Confirmed (In Transit / Pickup Scheduled)</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Crop Modal */}
      <AddCropModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        currentUser={currentUser}
        onListingCreated={handleListingCreated}
        prefillCrop={prefillCrop}
      />
    </div>
  );
}
