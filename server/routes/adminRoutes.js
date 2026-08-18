import express from 'express';
import { adminController } from '../controllers/adminController.js';

const router = express.Router();

router.get('/metrics', adminController.getMetrics);
router.get('/users', adminController.getAllUsers);
router.patch('/users/:id/verify', adminController.toggleVerification);

export default router;
