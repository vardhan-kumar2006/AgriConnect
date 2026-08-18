import React from 'react';
import { 
  Sprout, ShoppingBag, BarChart3, TrendingUp, ShieldCheck, 
  ArrowRight, Sparkles, CheckCircle2, CloudSun, Users, DollarSign, Layers 
} from 'lucide-react';

export default function LandingPage({ onSelectRole, onOpenIntelligence, onOpenMarketplace }) {
  return (
    <div className="space-y-16 py-8">
      {/* 3D Hero Section */}
      <div className="relative overflow-hidden rounded-3xl p-8 sm:p-14 bg-gradient-to-b from-[#0e2c1d] via-[#091b12] to-[#06110a] border border-emerald-500/30 shadow-3d-lg">
        {/* Background glow orbs */}
        <div className="glow-orb w-96 h-96 bg-emerald-500/20 -top-24 -left-24" />
        <div className="glow-orb w-96 h-96 bg-amber-500/15 -bottom-24 -right-24" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full card-3d border-emerald-500/40 text-emerald-300 text-xs font-bold shadow-3d-sm animate-float">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Smart Marketplace & Seasonal Crop Intelligence Platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display text-white leading-tight">
            Grow Smarter.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-amber-300">
              Sell Better.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
            AgriConnect connects farmers directly with wholesale & retail buyers, analyzing seasonal crop suitability and mandi price trends so farmers make high-profit cultivation and selling decisions.
          </p>

          {/* 2 Primary CTA Buttons (I'm a Farmer / I'm a Buyer) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onSelectRole('farmer')}
              className="w-full sm:w-auto btn-3d-emerald px-8 py-3.5 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2.5 shadow-3d-hover group"
            >
              <Sprout className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>I'm a Farmer (Explore AI & Sell)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onSelectRole('buyer')}
              className="w-full sm:w-auto btn-3d-gold px-8 py-3.5 rounded-2xl font-bold text-sm text-slate-950 flex items-center justify-center gap-2.5 shadow-3d-hover group"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>I'm a Buyer (Source Crops Direct)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 3 Value Pillars Mini-Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 text-left">
            <div 
              onClick={onOpenIntelligence}
              className="card-3d p-4 cursor-pointer hover:border-emerald-400/50 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-emerald-300">1. What to Grow?</h4>
                  <p className="text-[11px] text-slate-400">Seasonal Crop Intelligence</p>
                </div>
              </div>
            </div>

            <div 
              onClick={onOpenIntelligence}
              className="card-3d p-4 cursor-pointer hover:border-amber-400/50 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-amber-300">2. At What Price?</h4>
                  <p className="text-[11px] text-slate-400">Market Price Benchmarks</p>
                </div>
              </div>
            </div>

            <div 
              onClick={onOpenMarketplace}
              className="card-3d p-4 cursor-pointer hover:border-teal-400/50 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-teal-300">3. Who Can Buy?</h4>
                  <p className="text-[11px] text-slate-400">Direct Buyer Marketplace</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works - The 4 Step Story Flow */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">End-to-End Journey</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white mt-1">
            How AgriConnect Empowers Farmers
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            From preseason soil decision to verified buyer order confirmation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card-3d p-5 relative space-y-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-extrabold text-sm">
              01
            </div>
            <h3 className="font-bold text-sm text-white">Select Farm Conditions</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Farmer inputs district, season, soil type, and water source to evaluate crop suitability.
            </p>
          </div>

          <div className="card-3d p-5 relative space-y-3">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 font-extrabold text-sm">
              02
            </div>
            <h3 className="font-bold text-sm text-white">Receive Opportunity Score</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              AI engine ranks crops with demand signals, suitability %, and mandi price trajectories.
            </p>
          </div>

          <div className="card-3d p-5 relative space-y-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-extrabold text-sm">
              03
            </div>
            <h3 className="font-bold text-sm text-white">Publish Direct Listing</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Farmer lists harvest quantity, grade, and expected price compared against live mandi averages.
            </p>
          </div>

          <div className="card-3d p-5 relative space-y-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-extrabold text-sm">
              04
            </div>
            <h3 className="font-bold text-sm text-white">Direct Buyer Trade</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Wholesalers & supermarkets send order proposals directly; farmer accepts and completes trade.
            </p>
          </div>
        </div>
      </div>

      {/* Core Innovation Differentiator Card (Why We Are Better than Ordinary E-Commerce) */}
      <div className="card-3d p-8 border-emerald-500/40 bg-gradient-to-br from-[#0c2518] to-[#08170f] relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Key Hackathon Innovation</span>
            </div>
            <h3 className="text-2xl font-bold font-display text-white">
              Why AgriConnect is Not Just an E-Commerce Site
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ordinary agricultural websites only list produce after harvest when prices may have already crashed. AgriConnect adds an essential <strong>decision-support intelligence layer</strong> before the farmer plants or sells.
            </p>

            <ul className="space-y-2 pt-2 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Combines <strong>Season + Soil + Water + Mandi Trends</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Explainable Opportunity Score (1–100 & 5-Star Rating)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Contextual Weather Harvest Risk Alerts</span>
              </li>
            </ul>
          </div>

          <div className="card-3d-gold p-6 border-amber-500/40 space-y-3 text-center">
            <div className="text-3xl">🌾 ➔ 📈 ➔ 🤝</div>
            <h4 className="text-base font-bold text-white">The AgriConnect Pitch Sentence:</h4>
            <p className="text-xs text-amber-200/90 italic leading-relaxed">
              "AgriConnect doesn't just help farmers sell crops. It helps them make a better decision before selling or growing crops by combining seasonal suitability with market-price and market-activity information, and then connects them with potential buyers."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
