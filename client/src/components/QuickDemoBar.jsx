import React from 'react';
import { UserCheck, Sparkles, Shield, ShoppingBag, Sprout } from 'lucide-react';

export default function QuickDemoBar({ currentUser, onSwitchUser, onOpenAuthModal }) {
  const demoProfiles = [
    {
      id: 'usr-farmer-ramesh',
      name: 'Ramesh Kumar',
      role: 'farmer',
      badge: 'Farmer (Peddapalli)',
      icon: Sprout,
      color: 'from-emerald-600 to-teal-700',
      activeBorder: 'border-emerald-400',
      avatarBg: 'bg-emerald-500/20 text-emerald-300'
    },
    {
      id: 'usr-farmer-sita',
      name: 'Sita Devi',
      role: 'farmer',
      badge: 'Farmer (Warangal)',
      icon: Sprout,
      color: 'from-green-600 to-emerald-800',
      activeBorder: 'border-green-400',
      avatarBg: 'bg-green-500/20 text-green-300'
    },
    {
      id: 'usr-buyer-lakshmi',
      name: 'Sri Lakshmi Traders',
      role: 'buyer',
      badge: 'Buyer (Wholesale)',
      icon: ShoppingBag,
      color: 'from-amber-600 to-yellow-700',
      activeBorder: 'border-amber-400',
      avatarBg: 'bg-amber-500/20 text-amber-300'
    },
    {
      id: 'usr-buyer-freshmart',
      name: 'FreshMart Wholesale',
      role: 'buyer',
      badge: 'Buyer (Retail Chain)',
      icon: ShoppingBag,
      color: 'from-orange-600 to-amber-700',
      activeBorder: 'border-orange-400',
      avatarBg: 'bg-orange-500/20 text-orange-300'
    },
    {
      id: 'usr-admin-rajesh',
      name: 'Govt Admin',
      role: 'admin',
      badge: 'Admin Officer',
      icon: Shield,
      color: 'from-blue-600 to-indigo-700',
      activeBorder: 'border-blue-400',
      avatarBg: 'bg-blue-500/20 text-blue-300'
    }
  ];

  return (
    <div className="bg-[#0b1b12]/95 backdrop-blur-md border-b border-emerald-500/20 py-2.5 px-4 sticky top-0 z-50 shadow-3d-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left Indicator */}
        <div className="flex items-center gap-2">
          <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Switch Role / Account:</span>
          </div>
        </div>

        {/* Demo Switcher Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {demoProfiles.map((p) => {
            const Icon = p.icon;
            const isActive = currentUser && (currentUser.id === p.id || (currentUser.role === p.role && currentUser.name === p.name));

            return (
              <button
                key={p.id}
                onClick={() => onSwitchUser(p.id)}
                className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? `bg-gradient-to-r ${p.color} text-white shadow-3d-hover ring-2 ring-white/40 scale-105`
                    : 'bg-emerald-950/40 text-slate-300 hover:text-white hover:bg-emerald-900/60 border border-emerald-500/20'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center ${isActive ? 'bg-white/20' : p.avatarBg}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <div className="leading-none">{p.name}</div>
                  <div className={`text-[10px] font-normal leading-tight ${isActive ? 'text-white/80' : 'text-slate-400'}`}>
                    {p.badge}
                  </div>
                </div>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-white shadow-sm animate-ping ml-1" />
                )}
              </button>
            );
          })}

          <button
            onClick={onOpenAuthModal}
            className="text-xs text-emerald-400 hover:text-emerald-300 underline font-medium px-2 py-1"
          >
            Manual Login / Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
