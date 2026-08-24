import express from 'express';
import { getTestStatus, getProtectedStatus } from '../controllers/testController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/test
// @desc    Test public backend connection
// @access  Public
router.get('/test', getTestStatus);

// @route   GET /api/protected
// @desc    Test protected endpoint with JWT token verification
// @access  Protected (Requires Bearer token)
router.get('/protected', protect, getProtectedStatus);

export default router;
