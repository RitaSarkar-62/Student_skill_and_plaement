import express from 'express';
import {
  createApplication,
  getApplications,
  getApplicationById
} from '../controllers/applicationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply JWT authentication protection to all application routes
router.use(protect);

// @route   GET  /api/applications      - Get all applications for the logged-in student
// @route   POST /api/applications      - Submit a new job application
router.route('/')
  .get(getApplications)
  .post(createApplication);

// @route   GET /api/applications/:id  - Get single application details by ID (own application only)
router.route('/:id')
  .get(getApplicationById);

export default router;
