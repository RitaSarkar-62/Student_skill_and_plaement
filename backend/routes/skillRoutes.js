import express from 'express';
import {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill
} from '../controllers/skillController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply JWT authentication middleware to all skill routes
router.use(protect);

// @route   GET  /api/skills      - Get all skills for current student
// @route   POST /api/skills      - Create a new skill
router.route('/')
  .get(getSkills)
  .post(createSkill);

// @route   PUT    /api/skills/:id - Update skill by ID
// @route   DELETE /api/skills/:id - Delete skill by ID
router.route('/:id')
  .put(updateSkill)
  .delete(deleteSkill);

export default router;
