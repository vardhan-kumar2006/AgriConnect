import { db } from '../services/db.js';

export const intelligenceController = {
  // Get all crops from Agricultural Knowledge Base
  getAllCrops: (req, res) => {
    try {
      const crops = db.getCrops();
      res.json({ success: true, count: crops.length, crops });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Get specific crop details
  getCropById: (req, res) => {
    try {
      const { id } = req.params;
      const crop = db.getCropById(id);
      if (!crop) {
        return res.status(404).json({ success: false, message: 'Crop not found in knowledge base' });
      }

      const marketPrice = db.getCropMarketPrice(crop.id);
      res.json({
        success: true,
        crop: {
          ...crop,
          marketPrice: marketPrice || null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Core Seasonal Crop Intelligence & Opportunity Scoring Engine
  analyzeOpportunity: (req, res) => {
    try {
      const {
        season = 'Kharif',
        soilType = 'Black Soil',
        waterAvailability = 'Moderate',
        district = 'Peddapalli',
        investmentBudget = null
      } = req.body;

      const crops = db.getCrops();
      const marketData = db.getMarketPrices();

      const analyzedCrops = crops.map(crop => {
        // 1. Season Compatibility (35% weight)
        let seasonScore = 30;
        if (crop.suitableSeasons.includes(season)) {
          seasonScore = 100;
        }

        // 2. Soil Compatibility (35% weight)
        let soilScore = 35;
        if (crop.suitableSoils.includes(soilType)) {
          soilScore = 100;
        } else {
          // partial matches (e.g. loam variations)
          const isLoamMatch = soilType.includes('Loam') && crop.suitableSoils.some(s => s.includes('Loam'));
          const isBlackMatch = soilType.includes('Black') && crop.suitableSoils.some(s => s.includes('Black'));
          if (isLoamMatch || isBlackMatch) {
            soilScore = 75;
          }
        }

        // 3. Water Fit (30% weight)
        let waterScore = 40;
        if (crop.waterRequirement.toLowerCase() === waterAvailability.toLowerCase()) {
          waterScore = 100;
        } else if (
          (waterAvailability === 'High' && crop.waterRequirement === 'Moderate') ||
          (waterAvailability === 'Moderate' && crop.waterRequirement === 'Low')
        ) {
          waterScore = 85;
        } else if (waterAvailability === 'Low' && crop.waterRequirement === 'High') {
          waterScore = 20; // Critical moisture deficit
        }

        // Regional bonus (+5%)
        let regionBonus = 0;
        if (crop.suitableDistricts && crop.suitableDistricts.some(d => d.toLowerCase() === district.toLowerCase())) {
          regionBonus = 8;
        }

        // Overall Suitability Score (1-100)
        let suitabilityScore = Math.round(
          (seasonScore * 0.35) + (soilScore * 0.35) + (waterScore * 0.30) + regionBonus
        );
        suitabilityScore = Math.min(98, Math.max(25, suitabilityScore));

        // 4. Market Price & Trend Signal Analysis
        const priceInfo = marketData.prices[crop.id] || {
          currentAvgPrice: 30,
          bestObservedPrice: 35,
          priceTrend: 'Stable',
          trendPercentage: '+2.0%',
          demandSignal: 'Medium',
          arrivalsToday: '400 Qtl',
          activityStatus: 'Active'
        };

        let trendScore = 70;
        if (priceInfo.priceTrend === 'Rising') trendScore = 95;
        else if (priceInfo.priceTrend === 'Falling') trendScore = 38;

        let demandScore = 70;
        if (priceInfo.demandSignal === 'High') demandScore = 95;
        else if (priceInfo.demandSignal === 'Low') demandScore = 40;

        // Composite Opportunity Score
        const opportunityScore = Math.round(
          (suitabilityScore * 0.45) + (trendScore * 0.35) + (demandScore * 0.20)
        );

        // Star Rating (1 - 5)
        let stars = 3;
        if (opportunityScore >= 85) stars = 5;
        else if (opportunityScore >= 77) stars = 4;
        else if (opportunityScore >= 68) stars = 3;
        else stars = 2;

        // Explainability Insights Generation
        let opportunityLevel = 'Medium';
        if (opportunityScore >= 82) opportunityLevel = 'High';
        else if (opportunityScore < 68) opportunityLevel = 'Low';

        const insightHighlights = [];
        if (seasonScore === 100) insightHighlights.push(`Optimal for current ${season} season`);
        if (soilScore >= 80) insightHighlights.push(`Strong compatibility with ${soilType}`);
        if (priceInfo.priceTrend === 'Rising') insightHighlights.push(`Market prices trending upward (${priceInfo.trendPercentage})`);
        if (priceInfo.demandSignal === 'High') insightHighlights.push(`High procurement demand across regional mandis`);
        if (waterScore < 50) insightHighlights.push(`⚠️ Needs supplemental irrigation due to low water availability`);

        return {
          id: crop.id,
          name: crop.name,
          category: crop.category,
          emoji: crop.emoji,
          image: crop.image,
          durationDays: crop.durationDays,
          investmentPerAcre: crop.investmentPerAcre,
          estimatedYieldPerAcre: crop.estimatedYieldPerAcre,
          suitabilityScore,
          opportunityScore,
          opportunityLevel,
          stars,
          demandSignal: priceInfo.demandSignal,
          priceTrend: priceInfo.priceTrend,
          trendPercentage: priceInfo.trendPercentage,
          currentAvgPrice: priceInfo.currentAvgPrice,
          bestObservedPrice: priceInfo.bestObservedPrice,
          unit: priceInfo.unit,
          arrivalsToday: priceInfo.arrivalsToday,
          activityStatus: priceInfo.activityStatus,
          growthTips: crop.growthTips,
          insightHighlights,
          scoresBreakdown: {
            seasonMatch: seasonScore,
            soilMatch: soilScore,
            waterFit: waterScore,
            marketTrend: trendScore,
            demandMomentum: demandScore
          }
        };
      });

      // Sort by Opportunity Score descending
      analyzedCrops.sort((a, b) => b.opportunityScore - a.opportunityScore);

      res.json({
        success: true,
        analysisInput: {
          season,
          soilType,
          waterAvailability,
          district,
          investmentBudget
        },
        topOpportunities: analyzedCrops.slice(0, 4),
        allRankings: analyzedCrops
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Market Prices Benchmark
  getMarketPrices: (req, res) => {
    try {
      const data = db.getMarketPrices();
      res.json({ success: true, ...data });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Weather Harvest Advisory
  getWeatherAlerts: (req, res) => {
    try {
      const { district } = req.query;
      const alerts = db.getWeatherAlerts(district);
      res.json({ success: true, count: alerts.length, alerts });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
};
