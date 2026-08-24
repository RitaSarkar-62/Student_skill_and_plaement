import express from 'express';
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply JWT authentication middleware to all project routes
router.use(protect);

// @route   GET  /api/projects      - Get all projects for current student
// @route   POST /api/projects      - Create a new project
router.route('/')
  .get(getProjects)
  .post(createProject);

// @route   PUT    /api/projects/:id - Update project by ID
// @route   DELETE /api/projects/:id - Delete project by ID
router.route('/:id')
  .put(updateProject)
  .delete(deleteProject);

export default router;
