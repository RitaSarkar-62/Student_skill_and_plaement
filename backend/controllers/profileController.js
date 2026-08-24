import User from '../models/User.js';

/**
 * @desc    Get current student's profile
 * @route   GET /api/profile
 * @access  Private (JWT Protected)
 */
export const getProfile = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }

    return res.status(200).json({
      success: true,
      profile: {
        id: user._id,
        name: user.name,
        email: user.email,
        college: user.college,
        degree: user.degree,
        branch: user.branch,
        graduationYear: user.graduationYear,
        phone: user.phone,
        location: user.location,
        bio: user.bio,
        github: user.github,
        linkedin: user.linkedin,
        portfolio: user.portfolio,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  } catch (error) {
    console.error(`Get Profile Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Update current student's profile
 * @route   PUT /api/profile
 * @access  Private (JWT Protected)
 */
export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }

    // If updating email, check for valid format and uniqueness
    if (req.body.email && req.body.email.toLowerCase().trim() !== user.email) {
      const normalizedEmail = req.body.email.toLowerCase().trim();
      const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(normalizedEmail)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address'
        });
      }

      const emailExists = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: userId }
      });

      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: 'This email address is already in use by another account'
        });
      }

      user.email = normalizedEmail;
    }

    // Update allowable student profile fields
    if (req.body.name !== undefined) user.name = req.body.name.trim();
    if (req.body.college !== undefined) user.college = req.body.college.trim();
    if (req.body.degree !== undefined) user.degree = req.body.degree.trim();
    if (req.body.branch !== undefined) user.branch = req.body.branch.trim();
    if (req.body.graduationYear !== undefined) user.graduationYear = req.body.graduationYear;
    if (req.body.phone !== undefined) user.phone = req.body.phone.trim();
    if (req.body.location !== undefined) user.location = req.body.location.trim();
    if (req.body.bio !== undefined) user.bio = req.body.bio;
    if (req.body.github !== undefined) user.github = req.body.github.trim();
    if (req.body.linkedin !== undefined) user.linkedin = req.body.linkedin.trim();
    if (req.body.portfolio !== undefined) user.portfolio = req.body.portfolio.trim();

    // Security check: Normal students cannot change their role
    // Any req.body.role is intentionally ignored

    const updatedUser = await user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      profile: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        college: updatedUser.college,
        degree: updatedUser.degree,
        branch: updatedUser.branch,
        graduationYear: updatedUser.graduationYear,
        phone: updatedUser.phone,
        location: updatedUser.location,
        bio: updatedUser.bio,
        github: updatedUser.github,
        linkedin: updatedUser.linkedin,
        portfolio: updatedUser.portfolio,
        role: updatedUser.role,
        updatedAt: updatedUser.updatedAt
      }
    });
  } catch (error) {
    console.error(`Update Profile Error: ${error.message}`);
    next(error);
  }
};
