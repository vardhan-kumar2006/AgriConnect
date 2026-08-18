import React, { useState } from 'react';
import { X, User, Lock, Mail, MapPin, Phone, Building, Sprout, ArrowRight, KeyRound, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

// mode: 'login' | 'register' | 'forgot'
export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [role, setRole] = useState('farmer');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    newPassword: '',
    confirmPassword: '',
    phone: '',
    location: 'Peddapalli, Telangana',
    district: 'Peddapalli',
    farmSize: '4 Acres',
    soilType: 'Black Soil',
    company: '',
    businessType: 'Wholesale Mandi Merchant'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (mode === 'register') {
        const res = await api.register({ ...formData, role });
        if (res.success) {
          localStorage.setItem('agriconnect_token', res.token);
          onLoginSuccess(res.user);
          onClose();
        }
      } else if (mode === 'login') {
        const res = await api.login(formData.email, formData.password);
        if (res.success) {
          localStorage.setItem('agriconnect_token', res.token);
          onLoginSuccess(res.user);
          onClose();
        }
      } else if (mode === 'forgot') {
        if (!formData.newPassword || formData.newPassword !== formData.confirmPassword) {
          setError('Passwords do not match. Please re-enter.');
          setLoading(false);
          return;
        }
        if (formData.newPassword.length < 6) {
          setError('Password must be at least 6 characters.');
          setLoading(false);
          return;
        }
        const res = await api.resetPassword(formData.email, formData.newPassword);
        if (res.success) {
          setSuccessMsg(res.message);
          // Auto-switch to login after 2 seconds
          setTimeout(() => {
            setMode('login');
            setSuccessMsg('');
            setFormData(prev => ({ ...prev, password: formData.newPassword, newPassword: '', confirmPassword: '' }));
          }, 2000);
        }
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const isLogin = mode === 'login';
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';

  const titleMap = {
    login: 'Welcome Back',
    register: 'Create AgriConnect Account',
    forgot: 'Reset Your Password'
  };
  const subtitleMap = {
    login: 'Sign in to access your customized agricultural dashboard',
    register: 'Join our smart marketplace and crop intelligence network',
    forgot: 'Enter your registered email and choose a new password'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="card-3d max-w-md w-full p-6 sm:p-8 relative border-emerald-500/30 shadow-3d-hover my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-900/60"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center mb-3 shadow-3d-sm ${
            isForgot
              ? 'bg-gradient-to-br from-amber-400 to-orange-600'
              : 'bg-gradient-to-br from-emerald-400 to-teal-700'
          }`}>
            {isForgot
              ? <KeyRound className="w-6 h-6 text-slate-950 font-bold" />
              : <Sprout className="w-6 h-6 text-slate-950 font-bold" />
            }
          </div>
          <h2 className="text-2xl font-bold font-display text-white">
            {titleMap[mode]}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {subtitleMap[mode]}
          </p>
        </div>

        {/* Role Selector during registration */}
        {isRegister && (
          <div className="flex rounded-xl bg-slate-900/80 p-1 border border-emerald-500/20 mb-4">
            <button
              type="button"
              onClick={() => setRole('farmer')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                role === 'farmer'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🌾 I am a Farmer
            </button>
            <button
              type="button"
              onClick={() => setRole('buyer')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                role === 'buyer'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🏢 I am a Buyer
            </button>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-900/30 border border-red-500/30 text-red-300 text-xs">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-900/30 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Name field only on Register */}
          {isRegister && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                {role === 'farmer' ? 'Full Name' : 'Company / Buyer Name'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder={role === 'farmer' ? 'e.g. Ramesh Kumar' : 'e.g. Sri Lakshmi Agro Traders'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-900/80 border border-emerald-500/20 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                placeholder="you@agri.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-900/80 border border-emerald-500/20 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {/* Password — only on login and register */}
          {!isForgot && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-slate-900/80 border border-emerald-500/20 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                />
              </div>
              {/* Forgot password link — only in login mode */}
              {isLogin && (
                <div className="text-right mt-1.5">
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setError(''); setSuccessMsg(''); }}
                    className="text-[11px] text-amber-400 hover:text-amber-300 hover:underline font-semibold"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
            </div>
          )}

          {/* New Password fields — only in forgot mode */}
          {isForgot && (
            <>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="New password (min. 6 chars)"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                    className="w-full bg-slate-900/80 border border-amber-500/20 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className={`w-full bg-slate-900/80 border rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none ${
                      formData.confirmPassword && formData.newPassword !== formData.confirmPassword
                        ? 'border-red-500/50 focus:border-red-400'
                        : 'border-amber-500/20 focus:border-amber-400'
                    }`}
                  />
                </div>
                {formData.confirmPassword && formData.newPassword !== formData.confirmPassword && (
                  <span className="text-[10px] text-red-400 mt-0.5 block">Passwords do not match</span>
                )}
              </div>
            </>
          )}

          {/* Extra registration fields */}
          {isRegister && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                  District
                </label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full bg-slate-900/80 border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  placeholder="+91 98765..."
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-900/80 border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 mt-4 ${
              isForgot
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 hover:from-amber-400 hover:to-orange-500 transition-all shadow-lg'
                : role === 'buyer' && isRegister
                ? 'btn-3d-gold text-slate-950'
                : 'btn-3d-emerald text-white'
            }`}
          >
            {loading ? 'Processing...' : (
              <>
                <span>
                  {isForgot
                    ? 'Reset My Password'
                    : isRegister
                    ? 'Create My Account'
                    : 'Sign In to AgriConnect'
                  }
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1.5">
          {isForgot ? (
            <p>
              Remember your password?{' '}
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); setSuccessMsg(''); }}
                className="text-emerald-400 hover:underline font-semibold"
              >
                Back to Sign In
              </button>
            </p>
          ) : isRegister ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); }}
                className="text-emerald-400 hover:underline font-semibold"
              >
                Sign In
              </button>
            </p>
          ) : (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => { setMode('register'); setError(''); }}
                className="text-emerald-400 hover:underline font-semibold"
              >
                Register Now
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
