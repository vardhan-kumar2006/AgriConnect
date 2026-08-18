import express from 'express';
import { authController } from '../controllers/authController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/demo-accounts', authController.getDemoAccounts);
router.post('/demo-login', authController.demoLogin);
router.post('/login', authController.login);
router.post('/register', authController.register);
router.post('/reset-password', authController.resetPassword);
router.get('/me', requireAuth, authController.getMe);

export default router;
