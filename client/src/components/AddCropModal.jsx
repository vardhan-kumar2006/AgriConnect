import React, { useState, useEffect } from 'react';
import { X, Sprout, Plus, Sparkles, DollarSign, Calendar, MapPin, Tag, CheckCircle2, ArrowRight, Image as ImageIcon } from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../services/api';
import { getCropImage } from '../utils/cropImages';

export default function AddCropModal({ isOpen, onClose, currentUser, onListingCreated, prefillCrop }) {
  const [crops, setCrops] = useState([]);
  const [formData, setFormData] = useState({
    cropId: 'crop-tomato',
    cropName: 'Tomato',
    category: 'Vegetable',
    variety: 'Hybrid Red Vaishali',
    quantity: 500,
    unit: 'kg',
    expectedPrice: 22,
    harvestDate: '2026-08-25',
    location: currentUser?.location || 'Peddapalli, Telangana',
    district: currentUser?.district || 'Peddapalli',
    qualityGrade: 'Grade A+ (Export Quality)',
    organic: true,
    description: 'Fresh farm harvest with high uniform grading and low moisture.'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCrops() {
      try {
        const res = await api.getCrops();
        if (res.success) setCrops(res.crops);
      } catch (err) {
        console.error(err);
      }
    }
    loadCrops();
  }, []);

  // Update when prefillCrop is passed from intelligence view
  useEffect(() => {
    if (prefillCrop) {
      setFormData(prev => ({
        ...prev,
        cropId: prefillCrop.id,
        cropName: prefillCrop.name,
        category: prefillCrop.category,
        expectedPrice: prefillCrop.currentAvgPrice ? Math.round(prefillCrop.currentAvgPrice * 0.95) : prev.expectedPrice,
        description: `High-quality ${prefillCrop.name} grown in ${currentUser?.district || 'Peddapalli'}.`
      }));
    }
  }, [prefillCrop, currentUser]);

  if (!isOpen) return null;

  const handleCropChange = (cropId) => {
    const crop = crops.find(c => c.id === cropId);
    if (crop) {
      setFormData({
        ...formData,
        cropId: crop.id,
        cropName: crop.name,
        category: crop.category,
        expectedPrice: crop.id === 'crop-tomato' ? 22 : crop.id === 'crop-chilli' ? 180 : crop.id === 'crop-cotton' ? 72 : crop.id === 'crop-turmeric' ? 140 : crop.id === 'crop-groundnut' ? 65 : 25
      });
    }
  };

  const currentCropImg = getCropImage(formData.cropName);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.createListing({
        ...formData,
        image: currentCropImg
      });
      if (res.success) {
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 }
        });

        if (onListingCreated) onListingCreated(res.listing);
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="card-3d max-w-xl w-full p-6 sm:p-8 relative border-emerald-500/40 my-8 shadow-3d-hover max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-900/80 border border-slate-700/50"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-emerald-500/20">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center shadow-3d-sm">
            <Sprout className="w-6 h-6 text-slate-950 font-bold" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              Add New Crop Listing
            </h2>
            <p className="text-xs text-slate-300">
              Publish directly to verified buyers & supermarkets
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-900/30 border border-red-500/30 text-red-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Crop Selector with Photo Preview */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Select Crop
            </label>
            <select
              value={formData.cropId}
              onChange={(e) => handleCropChange(e.target.value)}
              className="w-full bg-[#071910] border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white font-semibold focus:outline-none focus:border-emerald-400"
            >
              {crops.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.name} ({c.category})
                </option>
              ))}
            </select>

            {/* Live Crop Photo Preview */}
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/70 border border-emerald-500/20">
              <img
                src={currentCropImg}
                alt={formData.cropName}
                className="w-14 h-14 rounded-lg object-cover border border-emerald-500/30 shadow-sm"
              />
              <div className="flex-1 text-xs">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <span>{formData.cropName} Photo</span>
                  <span className="text-[10px] text-emerald-400 font-normal">✓ High Resolution</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Category: {formData.category} • Automatically attached to buyer marketplace listing
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Variety */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Crop Variety / Grade
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Hybrid Red Vaishali"
                value={formData.variety}
                onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
                className="w-full bg-slate-900/90 border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            {/* Quality Grade */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Quality Grade
              </label>
              <select
                value={formData.qualityGrade}
                onChange={(e) => setFormData({ ...formData, qualityGrade: e.target.value })}
                className="w-full bg-[#071910] border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="Grade A+ (Export Quality)">Grade A+ (Export Quality)</option>
                <option value="Grade A (Supermarket Premium)">Grade A (Supermarket Premium)</option>
                <option value="Grade B (Commercial / Processing)">Grade B (Commercial / Processing)</option>
                <option value="Standard Mandi Grade">Standard Mandi Grade</option>
              </select>
            </div>
          </div>

          {/* Quantity & Expected Price */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Harvest Quantity
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="w-full bg-slate-900/90 border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                />
                <select
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  className="bg-[#071910] border border-emerald-500/20 rounded-xl px-2 py-2 text-xs text-white"
                >
                  <option value="kg">kg</option>
                  <option value="Tons">Tons</option>
                  <option value="Quintals">Quintals</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Expected Price (₹/kg)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.expectedPrice}
                  onChange={(e) => setFormData({ ...formData, expectedPrice: e.target.value })}
                  className="w-full bg-slate-900/90 border border-emerald-500/20 rounded-xl pl-7 pr-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>
          </div>

          {/* Harvest Date & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Expected Harvest Date
              </label>
              <input
                type="date"
                required
                value={formData.harvestDate}
                onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
                className="w-full bg-slate-900/90 border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Farm District / Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-slate-900/90 border border-emerald-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
              Description & Harvest Details
            </label>
            <textarea
              rows="2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-900/90 border border-emerald-500/20 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-400"
            />
          </div>

          {/* Organic check */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="organic"
              checked={formData.organic}
              onChange={(e) => setFormData({ ...formData, organic: e.target.checked })}
              className="rounded bg-slate-900 border-emerald-500 text-emerald-500 focus:ring-0"
            />
            <label htmlFor="organic" className="text-xs text-slate-300 font-medium cursor-pointer">
              🌿 Naturally grown / Organic cultivation practices applied
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-emerald-500/20">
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
              className="btn-3d-emerald px-6 py-2.5 rounded-xl font-bold text-xs text-white flex items-center gap-2"
            >
              {loading ? 'Publishing...' : (
                <>
                  <span>Publish Listing to Marketplace</span>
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
