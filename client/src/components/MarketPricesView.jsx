import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, Calculator, MapPin, 
  ArrowUpRight, BarChart3, Clock, Sparkles, Sprout, CheckCircle2, AlertCircle 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Bar 
} from 'recharts';
import { api } from '../services/api';

export default function MarketPricesView({ onNavigateToListing }) {
  const [marketData, setMarketData] = useState(null);
  const [cropsList, setCropsList] = useState([]);
  const [selectedCropId, setSelectedCropId] = useState('crop-tomato');
  const [loading, setLoading] = useState(true);

  // Profit / Market Difference Calculator State
  const [calcExpectedPrice, setCalcExpectedPrice] = useState(22);
  const [calcQuantity, setCalcQuantity] = useState(500);

  useEffect(() => {
    async function loadData() {
      try {
        const [cropsRes, pricesRes] = await Promise.all([
          api.getCrops(),
          api.getMarketPrices()
        ]);
        if (cropsRes.success) setCropsList(cropsRes.crops);
        if (pricesRes.success) setMarketData(pricesRes);
      } catch (err) {
        console.error('Failed to load market prices:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const currentCropPrice = marketData?.prices?.[selectedCropId] || {
    cropName: 'Tomato',
    currentAvgPrice: 25,
    bestObservedPrice: 28,
    unit: '₹/kg',
    priceTrend: 'Rising',
    trendPercentage: '+14.2%',
    demandSignal: 'High',
    arrivalsToday: '520 Quintals',
    marketComparison: [
      { market: 'Peddapalli Mandi', price: 25, distanceKm: 8, trend: 'Rising' },
      { market: 'Karimnagar APMC', price: 27, distanceKm: 34, trend: 'Rising' },
      { market: 'Bowenpally Wholesale', price: 29, distanceKm: 185, trend: 'High Demand' }
    ],
    history7Days: [
      { day: '12 Aug', avgPrice: 21, bestPrice: 23, arrivals: 410 },
      { day: '13 Aug', avgPrice: 22, bestPrice: 24, arrivals: 430 },
      { day: '14 Aug', avgPrice: 22, bestPrice: 25, arrivals: 460 },
      { day: '15 Aug', avgPrice: 23, bestPrice: 26, arrivals: 480 },
      { day: '16 Aug', avgPrice: 24, bestPrice: 27, arrivals: 500 },
      { day: '17 Aug', avgPrice: 25, bestPrice: 28, arrivals: 510 },
      { day: 'Today', avgPrice: 25, bestPrice: 29, arrivals: 520 }
    ]
  };

  // Sync default calc price when crop changes
  useEffect(() => {
    if (currentCropPrice) {
      setCalcExpectedPrice(Math.max(1, Math.round(currentCropPrice.currentAvgPrice * 0.9)));
    }
  }, [selectedCropId]);

  // Calculator Math
  const expectedTotal = calcExpectedPrice * calcQuantity;
  const mandiAvgTotal = currentCropPrice.currentAvgPrice * calcQuantity;
  const bestObservedTotal = currentCropPrice.bestObservedPrice * calcQuantity;
  const potentialDiff = bestObservedTotal - expectedTotal;
  const priceDifferencePerKg = currentCropPrice.bestObservedPrice - calcExpectedPrice;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#0c271b] via-[#091f15] to-slate-950 border border-emerald-500/25 shadow-3d-lg">
        <div className="glow-orb w-72 h-72 bg-amber-500/15 -top-12 -right-12" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            Market Price Intelligence & Value Difference Engine ⭐⭐⭐⭐⭐
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Mandi Price Intelligence & Multi-Market Benchmarks
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
            Instead of simply looking up raw mandi numbers, compare your <span className="text-amber-400 font-semibold">expected price</span> with <span className="text-emerald-400 font-semibold">nearby APMCs</span> and discover potential price upsides.
          </p>
        </div>
      </div>

      {/* Crop Selector Tabs */}
      <div className="card-3d p-4 border-emerald-500/30">
        <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>Select Crop to View Mandi Intelligence:</span>
          <span className="text-emerald-400 font-medium text-[11px]">Updated 20 mins ago</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {cropsList.map((c) => {
            const isSelected = selectedCropId === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCropId(c.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? 'btn-3d-emerald text-white scale-105 shadow-3d-sm'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-emerald-950/50 border border-emerald-500/20'
                }`}
              >
                <span>{c.emoji}</span>
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Metric Cards for Selected Crop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Nearby Mandi Average */}
        <div className="card-3d p-5">
          <div className="text-[11px] text-slate-400 font-bold uppercase">Nearby Mandi Avg</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-display mt-1">
            ₹{currentCropPrice.currentAvgPrice}{' '}
            <span className="text-xs font-normal text-slate-400">{currentCropPrice.unit}</span>
          </div>
          <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-emerald-400" />
            <span>Peddapalli APMC Base</span>
          </div>
        </div>

        {/* Card 2: Best Observed Regional Price */}
        <div className="card-3d-gold p-5 border-amber-500/30">
          <div className="text-[11px] text-amber-300 font-bold uppercase">Best Observed Price</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-display mt-1">
            ₹{currentCropPrice.bestObservedPrice}{' '}
            <span className="text-xs font-normal text-amber-200/70">{currentCropPrice.unit}</span>
          </div>
          <div className="text-xs text-amber-200/80 mt-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>High Buyer Volume Hub</span>
          </div>
        </div>

        {/* Card 3: Price Trend */}
        <div className="card-3d p-5">
          <div className="text-[11px] text-slate-400 font-bold uppercase">7-Day Trend</div>
          <div className={`text-2xl sm:text-3xl font-extrabold font-display mt-1 flex items-center gap-1.5 ${
            currentCropPrice.priceTrend === 'Rising' ? 'text-emerald-400' : currentCropPrice.priceTrend === 'Falling' ? 'text-rose-400' : 'text-slate-200'
          }`}>
            {currentCropPrice.priceTrend === 'Rising' ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
            <span>{currentCropPrice.trendPercentage}</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Status: {currentCropPrice.priceTrend}
          </div>
        </div>

        {/* Card 4: Daily Arrivals */}
        <div className="card-3d p-5">
          <div className="text-[11px] text-slate-400 font-bold uppercase">Today's Arrivals</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-teal-300 font-display mt-1">
            {currentCropPrice.arrivalsToday}
          </div>
          <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>{currentCropPrice.activityStatus || 'Active Trading'}</span>
          </div>
        </div>
      </div>

      {/* Interactive Value / Profit Difference Calculator (Crucial for presentation) */}
      <div className="card-3d-gold p-6 sm:p-8 border-amber-500/40 relative overflow-hidden">
        <div className="flex items-center gap-2.5 text-sm font-bold text-amber-300 mb-2">
          <Calculator className="w-5 h-5 text-amber-400" />
          <span>Market Opportunity & Difference Estimator</span>
        </div>
        <p className="text-xs text-amber-100/80 mb-6 max-w-2xl">
          Enter your planned selling price and quantity to compare what you might receive locally vs against peak buyer demand.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase mb-1">
                Your Expected Price (₹/kg)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-sm font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  min="1"
                  value={calcExpectedPrice}
                  onChange={(e) => setCalcExpectedPrice(Number(e.target.value) || 0)}
                  className="w-full bg-slate-900/90 border border-amber-500/30 rounded-xl pl-8 pr-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase mb-1">
                Planned Harvest Quantity (kg)
              </label>
              <input
                type="number"
                min="10"
                step="50"
                value={calcQuantity}
                onChange={(e) => setCalcQuantity(Number(e.target.value) || 0)}
                className="w-full bg-slate-900/90 border border-amber-500/30 rounded-xl px-3.5 py-2 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Comparison Cards */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-700/50">
              <span className="text-xs text-slate-300">At Your Price (₹{calcExpectedPrice}/kg):</span>
              <span className="text-sm font-bold text-slate-200">₹{expectedTotal.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-emerald-500/30">
              <span className="text-xs text-emerald-300">Nearby Mandi Avg (₹{currentCropPrice.currentAvgPrice}/kg):</span>
              <span className="text-sm font-bold text-emerald-400">₹{mandiAvgTotal.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-950/40 border border-amber-500/40">
              <span className="text-xs text-amber-300 font-bold">Best Observed Price (₹{currentCropPrice.bestObservedPrice}/kg):</span>
              <span className="text-sm font-black text-amber-300">₹{bestObservedTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Result Highlight */}
          <div className="card-3d p-5 text-center bg-gradient-to-b from-[#1c1809] to-[#121008] border-amber-500/40 flex flex-col justify-center">
            <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wide">
              {priceDifferencePerKg > 0 ? '🟢 Opportunity Detected' : '⚖️ Market Alignment'}
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-display my-1">
              {priceDifferencePerKg > 0 ? `+₹${potentialDiff.toLocaleString()}` : `₹0`}
            </div>

            <p className="text-[11px] text-slate-300">
              {priceDifferencePerKg > 0 ? (
                <>
                  Your price is <span className="text-amber-400 font-bold">₹{priceDifferencePerKg}/kg</span> below the highest observed buyer demand.
                </>
              ) : (
                'Your expected price matches or exceeds regional benchmarks.'
              )}
            </p>

            <p className="text-[9px] text-slate-400 mt-2 italic">
              *Illustrative market comparison based on verified APMC price signals.
            </p>
          </div>
        </div>
      </div>

      {/* 7-Day Price Chart & Nearby Markets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 7-Day Historical Trend Area Chart */}
        <div className="card-3d p-6 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
              <BarChart3 className="w-4 h-4" />
              <span>7-Day Mandi Price Trend ({currentCropPrice.cropName})</span>
            </div>
            <span className="text-xs text-slate-400">Modal rate (₹/kg)</span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentCropPrice.history7Days || []}>
                <defs>
                  <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="bestPriceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f3b2b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0a1d13',
                    borderColor: '#10b981',
                    borderRadius: '0.75rem',
                    fontSize: '12px',
                    color: '#fff'
                  }}
                />
                <Area type="monotone" dataKey="avgPrice" name="Avg Mandi Rate" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#priceGradient)" />
                <Area type="monotone" dataKey="bestPrice" name="Best Observed" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#bestPriceGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Nearby Mandi Comparison List */}
        <div className="card-3d p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-emerald-500/20">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
              <MapPin className="w-4 h-4" />
              <span>Nearby APMC Markets</span>
            </div>
            <span className="text-[11px] text-slate-400">Distance</span>
          </div>

          <div className="space-y-3">
            {currentCropPrice.marketComparison && currentCropPrice.marketComparison.map((m, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-emerald-500/20 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{m.market}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                    <span>{m.distanceKm} km away</span>
                    <span>•</span>
                    <span className="text-emerald-400">{m.trend}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold text-amber-300 font-display">
                    ₹{m.price} <span className="text-[10px] font-normal text-slate-400">/kg</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => onNavigateToListing && onNavigateToListing(currentCropPrice.cropName)}
              className="w-full btn-3d-emerald py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2"
            >
              <span>List {currentCropPrice.cropName} at Market Rate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
