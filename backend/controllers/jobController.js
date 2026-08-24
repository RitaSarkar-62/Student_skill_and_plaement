import mongoose from 'mongoose';
import Job from '../models/Job.js';

/**
 * Helper to normalize required skills array from string or array
 */
const formatSkills = (skills) => {
  if (Array.isArray(skills)) {
    return skills.map(s => String(s).trim()).filter(Boolean);
  }
  if (typeof skills === 'string') {
    return skills.split(',').map(s => s.trim()).filter(Boolean);
  }
  return [];
};

/**
 * @desc    Get all jobs
 * @route   GET /api/jobs
 * @access  Private (Students, Admins, etc.)
 */
export const getJobs = async (req, res, next) => {
  try {
    const { keyword, location, jobType, skill } = req.query;

    const filter = {};

    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword.trim(), $options: 'i' } },
        { company: { $regex: keyword.trim(), $options: 'i' } },
        { description: { $regex: keyword.trim(), $options: 'i' } }
      ];
    }

    if (location && location !== 'All') {
      filter.location = { $regex: location.trim(), $options: 'i' };
    }

    if (jobType && jobType !== 'All') {
      filter.jobType = { $regex: jobType.trim(), $options: 'i' };
    }

    if (skill) {
      filter.requiredSkills = { $regex: skill.trim(), $options: 'i' };
    }

    const jobs = await Job.find(filter)
      .populate('createdBy', 'name email role')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    console.error(`Get Jobs Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Get single job by ID
 * @route   GET /api/jobs/:id
 * @access  Private (Students, Admins, etc.)
 */
export const getJobById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    const job = await Job.findById(id).populate('createdBy', 'name email role');

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    return res.status(200).json({
      success: true,
      job
    });
  } catch (error) {
    console.error(`Get Job By ID Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Create a new job
 * @route   POST /api/jobs
 * @access  Private (Admin only)
 */
export const createJob = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const {
      title,
      company,
      location,
      jobType,
      description,
      requiredSkills,
      salary,
      applicationDeadline
    } = req.body;

    // Validate required fields
    if (!title || !company || !location || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, company, location, and description'
      });
    }

    const skillsArray = formatSkills(requiredSkills);

    const job = await Job.create({
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      jobType: jobType ? jobType.trim() : 'Full-time',
      description: description.trim(),
      requiredSkills: skillsArray,
      salary: salary ? salary.trim() : '',
      applicationDeadline: applicationDeadline ? new Date(applicationDeadline) : null,
      createdBy: userId
    });

    const populatedJob = await Job.findById(job._id).populate('createdBy', 'name email role');

    return res.status(201).json({
      success: true,
      message: 'Job created successfully',
      job: populatedJob
    });
  } catch (error) {
    console.error(`Create Job Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Update a job by ID
 * @route   PUT /api/jobs/:id
 * @access  Private (Admin only)
 */
export const updateJob = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      title,
      company,
      location,
      jobType,
      description,
      requiredSkills,
      salary,
      applicationDeadline
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Job title cannot be empty'
        });
      }
      job.title = title.trim();
    }

    if (company !== undefined) {
      if (!company.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Company name cannot be empty'
        });
      }
      job.company = company.trim();
    }

    if (location !== undefined) {
      if (!location.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Job location cannot be empty'
        });
      }
      job.location = location.trim();
    }

    if (jobType !== undefined) {
      if (!jobType.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Job type cannot be empty'
        });
      }
      job.jobType = jobType.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Job description cannot be empty'
        });
      }
      job.description = description.trim();
    }

    if (requiredSkills !== undefined) {
      job.requiredSkills = formatSkills(requiredSkills);
    }

    if (salary !== undefined) {
      job.salary = salary.trim();
    }

    if (applicationDeadline !== undefined) {
      job.applicationDeadline = applicationDeadline ? new Date(applicationDeadline) : null;
    }

    await job.save();

    const updatedJob = await Job.findById(job._id).populate('createdBy', 'name email role');

    return res.status(200).json({
      success: true,
      message: 'Job updated successfully',
      job: updatedJob
    });
  } catch (error) {
    console.error(`Update Job Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Delete a job by ID
 * @route   DELETE /api/jobs/:id
 * @access  Private (Admin only)
 */
export const deleteJob = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    await job.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Job deleted successfully',
      id
    });
  } catch (error) {
    console.error(`Delete Job Error: ${error.message}`);
    next(error);
  }
};
