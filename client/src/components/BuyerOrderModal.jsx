import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, DollarSign, Calendar, MapPin, CheckCircle2, User, Phone, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../services/api';
import { getCropImage } from '../utils/cropImages';

export default function BuyerOrderModal({ listing, isOpen, onClose, currentUser, onOrderSuccess }) {
  const [formData, setFormData] = useState({
    quantity: 300,
    offeredPrice: 22,
    deliveryDate: '2026-08-28',
    deliveryTime: 'Morning (08:00 AM - 12:00 PM)',
    deliveryLocation: currentUser?.location || 'Peddapalli Wholesale Market Yard',
    notes: 'Looking for immediate procurement. Quality inspection upon delivery.'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (listing) {
      setFormData(prev => ({
        ...prev,
        quantity: Math.min(listing.quantity, 300),
        offeredPrice: listing.expectedPrice,
        deliveryDate: listing.harvestDate || '2026-08-28',
        deliveryTime: prev.deliveryTime || 'Morning (08:00 AM - 12:00 PM)',
        deliveryLocation: `${currentUser?.company || currentUser?.name || 'Buyer Depot'}, ${currentUser?.district || listing.district || 'Peddapalli'}`
      }));
    }
  }, [listing, currentUser]);

  if (!isOpen || !listing) return null;

  const totalAmount = formData.quantity * formData.offeredPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        listingId: listing.id,
        cropName: listing.cropName,
        farmerId: listing.farmerId,
        farmerName: listing.farmerName,
        farmerPhone: listing.farmerPhone || '+91 98765 43210',
        quantity: formData.quantity,
        unit: listing.unit || 'kg',
        offeredPrice: formData.offeredPrice,
        deliveryDate: formData.deliveryDate,
        deliveryTime: formData.deliveryTime,
        deliveryLocation: formData.deliveryLocation,
        notes: formData.notes
      };

      const res = await api.createOrder(payload);
      if (res.success) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        if (onOrderSuccess) onOrderSuccess(res.order);
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Failed to submit order request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="card-3d max-w-xl w-full p-6 sm:p-8 relative border-amber-500/40 my-8 shadow-3d-hover max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-900/80 border border-slate-700/50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-amber-500/20">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-3d-sm">
            <ShoppingBag className="w-6 h-6 text-slate-950 font-bold" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              Send Order Enquiry to Farmer
            </h2>
            <p className="text-xs text-slate-300">
              Direct procurement proposal with transparent pricing
            </p>
          </div>
        </div>

        {/* Listing & Farmer Summary Card with Direct Phone Contact */}
        <div className="card-3d p-4 bg-slate-900/80 mb-5 border-emerald-500/30 space-y-3">
          <div className="flex items-start gap-4">
            <img
              src={getCropImage(listing.cropName, listing.image)}
              alt={listing.cropName}
              onError={(e) => { e.target.src = getCropImage(listing.cropName); }}
              className="w-16 h-16 rounded-xl object-cover border border-emerald-500/30 shrink-0"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">{listing.cropName} ({listing.variety})</h3>
                <span className="text-xs font-black text-amber-300">₹{listing.expectedPrice}/{listing.unit}</span>
              </div>
              <div className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span>Farmer: <strong className="text-white">{listing.farmerName}</strong></span>
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Location: {listing.location} • Available: {listing.quantity} {listing.unit} • Grade: {listing.qualityGrade}
              </div>
            </div>
          </div>

          {/* Farmer Contact Details Bar */}
          <div className="pt-2 border-t border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="text-xs text-slate-300 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Farmer Direct Contact: <strong className="text-emerald-400 font-bold">{listing.farmerPhone || '+91 98765 43210'}</strong></span>
            </div>
            <a
              href={`tel:${listing.farmerPhone || '+91 98765 43210'}`}
              className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>Call Farmer Now</span>
            </a>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-900/30 border border-red-500/30 text-red-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {/* Purchase Quantity */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Order Quantity ({listing.unit})
              </label>
              <input
                type="number"
                required
                min="1"
                max={listing.quantity}
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) || 0 })}
                className="w-full bg-slate-900/90 border border-amber-500/30 rounded-xl px-3.5 py-2 text-xs text-white font-bold focus:outline-none focus:border-amber-400"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">Max available: {listing.quantity} {listing.unit}</span>
            </div>

            {/* Offered Price */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Offered Price (₹/{listing.unit})
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.offeredPrice}
                  onChange={(e) => setFormData({ ...formData, offeredPrice: Number(e.target.value) || 0 })}
                  className="w-full bg-slate-900/90 border border-amber-500/30 rounded-xl pl-7 pr-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-amber-400"
                />
              </div>
              <span className="text-[10px] text-emerald-400 mt-0.5 block">Farmer asked: ₹{listing.expectedPrice}/{listing.unit}</span>
            </div>
          </div>

          {/* Real-time calculated Total Value Card */}
          <div className="card-3d-gold p-3.5 bg-amber-950/30 border-amber-500/30 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-amber-300 uppercase font-bold">Total Proposed Value</div>
              <div className="text-xs text-slate-300">
                {formData.quantity} {listing.unit} × ₹{formData.offeredPrice}
              </div>
            </div>
            <div className="text-xl font-black text-amber-300 font-display">
              ₹{totalAmount.toLocaleString()}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Preferred Delivery Date */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Preferred Delivery Date
              </label>
              <input
                type="date"
                required
                value={formData.deliveryDate}
                onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                className="w-full bg-slate-900/90 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Time of Delivery Slot */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Time of Delivery
              </label>
              <select
                value={formData.deliveryTime}
                onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                className="w-full bg-[#071910] border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="Morning (08:00 AM - 12:00 PM)">🌅 Morning (08:00 AM - 12:00 PM)</option>
                <option value="Afternoon (12:00 PM - 04:00 PM)">☀️ Afternoon (12:00 PM - 04:00 PM)</option>
                <option value="Evening (04:00 PM - 08:00 PM)">🌆 Evening (04:00 PM - 08:00 PM)</option>
                <option value="Early Mandi Slot (04:00 AM - 08:00 AM)">🌙 Early Mandi Slot (04:00 AM - 08:00 AM)</option>
              </select>
            </div>
          </div>

          {/* Delivery Depot */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
              Delivery Yard / Depot Address
            </label>
            <input
              type="text"
              required
              value={formData.deliveryLocation}
              onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
              className="w-full bg-slate-900/90 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
              Procurement & Inspection Terms
            </label>
            <textarea
              rows="2"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full bg-slate-900/90 border border-amber-500/30 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-amber-500/20">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-3d-gold px-6 py-2.5 rounded-xl font-bold text-xs text-slate-950 flex items-center gap-2"
            >
              {loading ? 'Sending Request...' : (
                <>
                  <span>Send Order Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
