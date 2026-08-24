import express from 'express';
import { getProfile, updateProfile } from '../controllers/profileController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/profile
// @desc    Get current user profile
// @access  Private (Requires Bearer token)
router.get('/', protect, getProfile);

// @route   PUT /api/profile
// @desc    Update current user profile
// @access  Private (Requires Bearer token)
router.put('/', protect, updateProfile);

export default router;
