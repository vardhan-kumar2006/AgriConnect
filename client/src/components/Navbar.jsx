import React from 'react';
import { Sprout, ShoppingBag, BarChart3, CloudSun, Shield, PlusCircle, CheckCircle2, User, LogOut } from 'lucide-react';

export default function Navbar({ currentUser, activeTab, onTabChange, onLogout, onOpenAuthModal }) {
  const getNavLinks = () => {
    if (!currentUser) {
      return [
        { id: 'landing', label: 'Platform Overview', icon: Sprout },
        { id: 'intelligence', label: 'Crop Intelligence', icon: BarChart3 },
        { id: 'marketplace', label: 'Live Marketplace', icon: ShoppingBag },
      ];
    }

    if (currentUser.role === 'farmer') {
      return [
        { id: 'farmer-dashboard', label: 'Dashboard & Advisory', icon: Sprout },
        { id: 'crop-intelligence', label: 'Seasonal AI Intelligence', icon: BarChart3 },
        { id: 'market-prices', label: 'Mandi Price Rates', icon: BarChart3 },
        { id: 'farmer-listings', label: 'My Crop Listings', icon: ShoppingBag },
        { id: 'farmer-orders', label: 'Buyer Enquiries & Orders', icon: ShoppingBag },
      ];
    }

    if (currentUser.role === 'buyer') {
      return [
        { id: 'buyer-marketplace', label: 'Browse Farm Listings', icon: ShoppingBag },
        { id: 'buyer-orders', label: 'My Enquiries & Orders', icon: CheckCircle2 },
      ];
    }

    if (currentUser.role === 'admin') {
      return [
        { id: 'admin-dashboard', label: 'Platform Overview', icon: Shield },
        { id: 'admin-analytics', label: 'Market Analytics', icon: BarChart3 },
        { id: 'admin-listings', label: 'Listings & Moderation', icon: ShoppingBag },
        { id: 'admin-orders', label: 'Transactions Feed', icon: CheckCircle2 },
      ];
    }

    return [];
  };

  const navLinks = getNavLinks();

  return (
    <header className="bg-[#08160e]/90 backdrop-blur-xl border-b border-emerald-500/15 sticky top-[53px] z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo with 3D feel */}
          <div 
            onClick={() => onTabChange(currentUser ? (currentUser.role === 'farmer' ? 'farmer-dashboard' : currentUser.role === 'buyer' ? 'buyer-marketplace' : 'admin-dashboard') : 'landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-600 to-teal-800 p-0.5 shadow-3d-md group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-[#081a10] rounded-[14px] flex items-center justify-center">
                <Sprout className="w-5 h-5 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-xl font-extrabold tracking-tight text-white">
                  Agri<span className="text-emerald-400">Connect</span>
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/30 text-[10px] font-bold text-emerald-300">
                  3D AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">
                Grow Smarter. Sell Better.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-3d-sm'
                      : 'text-slate-300 hover:text-white hover:bg-emerald-950/30'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action / Profile area */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="card-3d px-3 py-1.5 flex items-center gap-2 border-emerald-500/30">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 font-bold text-xs shadow-3d-sm">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      {currentUser.name}
                      {currentUser.verified && (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      )}
                    </div>
                    <div className="text-[10px] text-emerald-300/80 capitalize">
                      {currentUser.role} • {currentUser.district || currentUser.location}
                    </div>
                  </div>
                </div>

                <button
                  onClick={onLogout}
                  title="Log out"
                  className="p-2 rounded-xl bg-slate-900/60 hover:bg-red-950/40 text-slate-400 hover:text-red-400 border border-slate-700/40 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="btn-3d-emerald px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>Log In / Sign Up</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
