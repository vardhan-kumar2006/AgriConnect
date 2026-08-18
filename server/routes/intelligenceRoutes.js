import express from 'express';
import { intelligenceController } from '../controllers/intelligenceController.js';

const router = express.Router();

router.get('/crops', intelligenceController.getAllCrops);
router.get('/crops/:id', intelligenceController.getCropById);
router.post('/analyze', intelligenceController.analyzeOpportunity);
router.get('/market-prices', intelligenceController.getMarketPrices);
router.get('/weather-alerts', intelligenceController.getWeatherAlerts);

export default router;
