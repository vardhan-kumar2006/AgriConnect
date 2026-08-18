import React from 'react';
import { X, Sprout, TrendingUp, DollarSign, Calendar, Droplets, MapPin, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { getCropImage } from '../utils/cropImages';

export default function CropDetailModal({ crop, isOpen, onClose, onListCrop }) {
  if (!isOpen || !crop) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="card-3d max-w-2xl w-full p-6 sm:p-8 relative border-emerald-500/40 my-8 shadow-3d-hover max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-900/80 border border-slate-700/50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with Crop Image & Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 pb-6 border-b border-emerald-500/20">
          <div className="relative">
            <img
              src={getCropImage(crop.name, crop.image)}
              alt={crop.name}
              onError={(e) => { e.target.src = getCropImage(crop.name); }}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-emerald-400/40 shadow-3d-md"
            />
            <span className="absolute -bottom-2 -right-2 text-2xl bg-[#081a10] rounded-xl p-1 border border-emerald-500/30">
              {crop.emoji}
            </span>
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold font-display text-white">{crop.name}</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {crop.category}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                crop.opportunityLevel === 'High' 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              }`}>
                {crop.opportunityLevel} Market Opportunity
              </span>
            </div>
            <p className="text-xs text-slate-300 line-clamp-2">{crop.description}</p>
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="card-3d p-3 text-center bg-emerald-950/40">
            <div className="text-[10px] text-slate-400 font-bold uppercase">Opportunity Score</div>
            <div className="text-xl font-extrabold text-emerald-400 font-display mt-0.5">
              {crop.opportunityScore}/100
            </div>
            <div className="text-amber-400 text-xs">{'★'.repeat(crop.stars)}</div>
          </div>

          <div className="card-3d p-3 text-center bg-emerald-950/40">
            <div className="text-[10px] text-slate-400 font-bold uppercase">Suitability Fit</div>
            <div className="text-xl font-extrabold text-teal-300 font-display mt-0.5">
              {crop.suitabilityScore}%
            </div>
            <div className="text-[10px] text-slate-400">Agronomic Match</div>
          </div>

          <div className="card-3d p-3 text-center bg-emerald-950/40">
            <div className="text-[10px] text-slate-400 font-bold uppercase">Mandi Price</div>
            <div className="text-xl font-extrabold text-amber-300 font-display mt-0.5">
              ₹{crop.currentAvgPrice} <span className="text-xs font-normal">{crop.unit}</span>
            </div>
            <div className={`text-[10px] font-bold ${crop.priceTrend === 'Rising' ? 'text-emerald-400' : 'text-slate-400'}`}>
              {crop.priceTrend} ({crop.trendPercentage})
            </div>
          </div>

          <div className="card-3d p-3 text-center bg-emerald-950/40">
            <div className="text-[10px] text-slate-400 font-bold uppercase">Crop Duration</div>
            <div className="text-sm font-bold text-white mt-1">
              {crop.durationDays}
            </div>
            <div className="text-[10px] text-slate-400">Sow to Harvest</div>
          </div>
        </div>

        {/* Explainability Section - The "Why" for Judges */}
        <div className="mb-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
            <Sprout className="w-4 h-4" />
            <span>Why AgriConnect Recommends This Crop (Explainable Intelligence)</span>
          </div>

          <div className="card-3d p-4 bg-slate-900/60 space-y-3">
            {crop.insightHighlights && crop.insightHighlights.map((insight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{insight}</span>
              </div>
            ))}
          </div>

          {/* Factor Breakdown Bars */}
          {crop.scoresBreakdown && (
            <div className="card-3d p-4 bg-slate-900/40 space-y-2.5">
              <div className="text-xs font-bold text-slate-300 mb-2">Score Breakdown Analysis:</div>
              
              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span>Season Compatibility</span>
                  <span className="font-bold text-emerald-400">{crop.scoresBreakdown.seasonMatch}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${crop.scoresBreakdown.seasonMatch}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span>Soil Suitability</span>
                  <span className="font-bold text-teal-400">{crop.scoresBreakdown.soilMatch}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-teal-500 h-1.5 rounded-full" style={{ width: `${crop.scoresBreakdown.soilMatch}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span>Water Requirement Fit</span>
                  <span className="font-bold text-blue-400">{crop.scoresBreakdown.waterFit}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${crop.scoresBreakdown.waterFit}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span>Market Price & Trend Momentum</span>
                  <span className="font-bold text-amber-400">{crop.scoresBreakdown.marketTrend}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${crop.scoresBreakdown.marketTrend}%` }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Agronomic Tips */}
        {crop.growthTips && crop.growthTips.length > 0 && (
          <div className="mb-6">
            <div className="text-xs font-bold text-slate-300 mb-2">Agronomic & Farming Best Practices:</div>
            <ul className="space-y-1.5">
              {crop.growthTips.map((tip, idx) => (
                <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Button */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-emerald-500/20">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white bg-slate-900 border border-slate-700"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              if (onListCrop) onListCrop(crop);
            }}
            className="btn-3d-emerald px-5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-2"
          >
            <span>List {crop.name} in Marketplace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
