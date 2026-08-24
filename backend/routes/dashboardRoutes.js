import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply JWT authentication protection
router.use(protect);

// @route   GET /api/dashboard
// @desc    Get dashboard metrics for authenticated student
// @access  Private (JWT Protected)
router.get('/', getDashboardStats);

export default router;
