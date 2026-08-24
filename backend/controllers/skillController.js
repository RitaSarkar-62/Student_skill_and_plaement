import Skill from '../models/Skill.js';

/**
 * @desc    Get all skills for the logged-in student
 * @route   GET /api/skills
 * @access  Private (JWT Protected)
 */
export const getSkills = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const skills = await Skill.find({ user: userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: skills.length,
      skills
    });
  } catch (error) {
    console.error(`Get Skills Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Add a new skill for the logged-in student
 * @route   POST /api/skills
 * @access  Private (JWT Protected)
 */
export const createSkill = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { name, level } = req.body;

    // Validate required fields
    if (!name || level === undefined || level === null) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both skill name and level'
      });
    }

    const numericLevel = Number(level);
    if (isNaN(numericLevel) || numericLevel < 0 || numericLevel > 100) {
      return res.status(400).json({
        success: false,
        message: 'Skill level must be a number between 0 and 100'
      });
    }

    // Check if skill already exists for this student
    const existingSkill = await Skill.findOne({
      user: userId,
      name: { $regex: new RegExp(`^${name.trim()}$`, 'i') }
    });

    if (existingSkill) {
      return res.status(400).json({
        success: false,
        message: `You have already added '${name.trim()}'. You can update its level instead.`
      });
    }

    const skill = await Skill.create({
      user: userId,
      name: name.trim(),
      level: numericLevel
    });

    return res.status(201).json({
      success: true,
      message: 'Skill added successfully',
      skill
    });
  } catch (error) {
    console.error(`Create Skill Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Update a skill (name or level)
 * @route   PUT /api/skills/:id
 * @access  Private (JWT Protected)
 */
export const updateSkill = async (req, res, next) => {
  try {
    const userId = (req.user._id || req.user.id).toString();
    const { id } = req.params;
    const { name, level } = req.body;

    const skill = await Skill.findById(id);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    // Ensure student only updates their own skill
    if (skill.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to modify this skill'
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Skill name cannot be empty'
        });
      }
      skill.name = name.trim();
    }

    if (level !== undefined) {
      const numericLevel = Number(level);
      if (isNaN(numericLevel) || numericLevel < 0 || numericLevel > 100) {
        return res.status(400).json({
          success: false,
          message: 'Skill level must be a number between 0 and 100'
        });
      }
      skill.level = numericLevel;
    }

    const updatedSkill = await skill.save();

    return res.status(200).json({
      success: true,
      message: 'Skill updated successfully',
      skill: updatedSkill
    });
  } catch (error) {
    console.error(`Update Skill Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Delete a skill
 * @route   DELETE /api/skills/:id
 * @access  Private (JWT Protected)
 */
export const deleteSkill = async (req, res, next) => {
  try {
    const userId = (req.user._id || req.user.id).toString();
    const { id } = req.params;

    const skill = await Skill.findById(id);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    // Ensure student only deletes their own skill
    if (skill.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this skill'
      });
    }

    await skill.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Skill deleted successfully',
      id
    });
  } catch (error) {
    console.error(`Delete Skill Error: ${error.message}`);
    next(error);
  }
};
