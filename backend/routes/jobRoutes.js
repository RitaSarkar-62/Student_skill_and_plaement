import express from 'express';
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
} from '../controllers/jobController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all job endpoints (requires valid JWT token)
router.use(protect);

// @route   GET  /api/jobs          - Get all jobs (Accessible by students)
// @route   POST /api/jobs          - Create a new job (Admin only)
router.route('/')
  .get(getJobs)
  .post(adminOnly, createJob);

// @route   GET    /api/jobs/:id    - Get job details by ID (Accessible by students)
// @route   PUT    /api/jobs/:id    - Update job by ID (Admin only)
// @route   DELETE /api/jobs/:id    - Delete job by ID (Admin only)
router.route('/:id')
  .get(getJobById)
  .put(adminOnly, updateJob)
  .delete(adminOnly, deleteJob);

export default router;
