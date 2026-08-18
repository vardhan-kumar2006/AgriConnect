import React, { useState, useEffect } from 'react';
import { Sprout, ShoppingBag, BarChart3, ShieldCheck, Heart, Github } from 'lucide-react';
import { api } from './services/api';
import QuickDemoBar from './components/QuickDemoBar';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import LandingPage from './pages/LandingPage';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CropIntelligenceView from './components/CropIntelligenceView';
import MarketPricesView from './components/MarketPricesView';

export default function App() {
  // Default to Farmer Ramesh Kumar on initial load for instant demo readiness
  const [currentUser, setCurrentUser] = useState({
    id: 'usr-farmer-ramesh',
    name: 'Ramesh Kumar',
    email: 'ramesh@agri.com',
    role: 'farmer',
    phone: '+91 98765 43210',
    location: 'Peddapalli, Telangana',
    district: 'Peddapalli',
    farmSize: '4.5 Acres',
    soilType: 'Black Soil',
    verified: true
  });

  const [activeTab, setActiveTab] = useState('farmer-dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // 1-Click Demo Switcher Handler
  const handleSwitchUser = async (userIdOrRole) => {
    try {
      const res = await api.demoLogin(userIdOrRole);
      if (res.success) {
        localStorage.setItem('agriconnect_token', res.token);
        setCurrentUser(res.user);

        // Auto navigate to role's primary view
        if (res.user.role === 'farmer') {
          setActiveTab('farmer-dashboard');
        } else if (res.user.role === 'buyer') {
          setActiveTab('buyer-marketplace');
        } else if (res.user.role === 'admin') {
          setActiveTab('admin-dashboard');
        }
      }
    } catch (err) {
      console.error('Demo login failed:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('agriconnect_token');
    setCurrentUser(null);
    setActiveTab('landing');
  };

  const handleRoleSelectFromLanding = (role) => {
    if (role === 'farmer') {
      handleSwitchUser('usr-farmer-ramesh');
    } else if (role === 'buyer') {
      handleSwitchUser('usr-buyer-lakshmi');
    }
  };

  return (
    <div className="min-h-screen bg-[#07140d] text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* 1-Click Hackathon Demo Bar */}
      <QuickDemoBar
        currentUser={currentUser}
        onSwitchUser={handleSwitchUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* 3D Glassmorphism Navbar */}
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={handleLogout}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* LANDING PAGE */}
        {activeTab === 'landing' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <LandingPage
              onSelectRole={handleRoleSelectFromLanding}
              onOpenIntelligence={() => setActiveTab('crop-intelligence')}
              onOpenMarketplace={() => setActiveTab('buyer-marketplace')}
            />
          </div>
        )}

        {/* STANDALONE CROP INTELLIGENCE VIEW */}
        {activeTab === 'crop-intelligence' && !currentUser && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <CropIntelligenceView
              onListCrop={() => {
                handleSwitchUser('usr-farmer-ramesh');
                setActiveTab('farmer-listings');
              }}
            />
          </div>
        )}

        {/* STANDALONE MARKET PRICES VIEW */}
        {activeTab === 'market-prices' && !currentUser && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <MarketPricesView
              onNavigateToListing={() => {
                handleSwitchUser('usr-farmer-ramesh');
                setActiveTab('farmer-listings');
              }}
            />
          </div>
        )}

        {/* FARMER VIEWS */}
        {currentUser?.role === 'farmer' && (
          <FarmerDashboard
            currentUser={currentUser}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        )}

        {/* BUYER VIEWS */}
        {currentUser?.role === 'buyer' && (
          <BuyerDashboard
            currentUser={currentUser}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        )}

        {/* ADMIN VIEWS */}
        {currentUser?.role === 'admin' && (
          <AdminDashboard
            currentUser={currentUser}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#050e09] border-t border-emerald-500/15 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Sprout className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-white">AgriConnect</span>
            <span>— Smart Marketplace & Seasonal Crop Intelligence Platform</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>36-Hour Hackathon Prototype</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">"Grow Smarter. Sell Better."</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal for manual sign-in / registration */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          if (user.role === 'farmer') setActiveTab('farmer-dashboard');
          else if (user.role === 'buyer') setActiveTab('buyer-marketplace');
          else setActiveTab('admin-dashboard');
        }}
      />
    </div>
  );
}
