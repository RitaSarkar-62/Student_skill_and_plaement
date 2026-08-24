import mongoose from 'mongoose';
import User from '../models/User.js';
import Skill from '../models/Skill.js';
import Project from '../models/Project.js';
import Application from '../models/Application.js';

/**
 * Helper to calculate profile completion percentage
 * Checks key profile fields: name, email, college, degree, branch,
 * graduationYear, phone, location, bio, github, linkedin, portfolio.
 */
export const calculateProfileCompletion = (user) => {
  if (!user) return 0;

  const fields = [
    'name',
    'email',
    'college',
    'degree',
    'branch',
    'graduationYear',
    'phone',
    'location',
    'bio',
    'github',
    'linkedin',
    'portfolio'
  ];

  let filledCount = 0;
  for (const field of fields) {
    const val = user[field];
    if (val !== undefined && val !== null) {
      if (typeof val === 'string' && val.trim().length > 0) {
        filledCount++;
      } else if (typeof val !== 'string') {
        filledCount++;
      }
    }
  }

  return Math.round((filledCount / fields.length) * 100);
};

/**
 * @desc    Get dashboard metrics and statistics for the logged-in student
 * @route   GET /api/dashboard
 * @access  Private (JWT Protected)
 */
export const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;

    let user = null;
    let studentName = req.user.name || '';
    let profileCompletion = 0;

    if (mongoose.connection.readyState === 1) {
      user = await User.findById(userId);
    } else if (req.user) {
      user = req.user;
    }

    if (user) {
      studentName = user.name || studentName;
      profileCompletion = calculateProfileCompletion(user);
    }

    let skillsCount = 0;
    let projectsCount = 0;
    let applicationsCount = 0;
    let shortlistedCount = 0;
    let interviewsCount = 0;
    let selectedCount = 0;

    if (mongoose.connection.readyState === 1) {
      [
        skillsCount,
        projectsCount,
        applicationsCount,
        shortlistedCount,
        interviewsCount,
        selectedCount
      ] = await Promise.all([
        Skill.countDocuments({ user: userId }),
        Project.countDocuments({ user: userId }),
        Application.countDocuments({ student: userId }),
        Application.countDocuments({ student: userId, status: 'Shortlisted' }),
        Application.countDocuments({ student: userId, status: 'Interview' }),
        Application.countDocuments({ student: userId, status: 'Selected' })
      ]);
    }

    return res.status(200).json({
      success: true,
      data: {
        studentName,
        profileCompletion,
        skills: skillsCount,
        projects: projectsCount,
        applications: applicationsCount,
        shortlisted: shortlistedCount,
        interviews: interviewsCount,
        selected: selectedCount
      }
    });
  } catch (error) {
    console.error(`Get Dashboard Stats Error: ${error.message}`);
    next(error);
  }
};
