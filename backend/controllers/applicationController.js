import mongoose from 'mongoose';
import Application from '../models/Application.js';
import Job from '../models/Job.js';

/**
 * @desc    Submit a new job application
 * @route   POST /api/applications
 * @access  Private (Students)
 */
export const createApplication = async (req, res, next) => {
  try {
    const studentId = req.user._id || req.user.id;
    const jobId = req.body.job || req.body.jobId;

    if (!jobId || !mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid job ID'
      });
    }

    // 1. Check if the target job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // 2. Prevent student from applying to the same job multiple times
    const existingApplication = await Application.findOne({
      student: studentId,
      job: jobId
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    // 3. Create the new application with status = "Applied"
    const application = await Application.create({
      student: studentId,
      job: jobId,
      status: 'Applied',
      appliedAt: new Date()
    });

    // 4. Populate job and student details for the response
    const populatedApplication = await Application.findById(application._id)
      .populate('job', 'title company location jobType salary applicationDeadline')
      .populate('student', 'name email college branch');

    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application: populatedApplication
    });
  } catch (error) {
    // Handle MongoDB duplicate key error (code 11000) for concurrency safety
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    console.error(`Create Application Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Get all applications for the logged-in student
 * @route   GET /api/applications
 * @access  Private (Students only see their own applications)
 */
export const getApplications = async (req, res, next) => {
  try {
    const studentId = req.user._id || req.user.id;

    // Students only see their own applications
    const filter = (req.user.role === 'admin' && req.query.all === 'true')
      ? {}
      : { student: studentId };

    const applications = await Application.find(filter)
      .populate('job', 'title company location jobType salary applicationDeadline description requiredSkills')
      .populate('student', 'name email college degree branch graduationYear phone')
      .sort({ appliedAt: -1, createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    console.error(`Get Applications Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Get a single application by ID
 * @route   GET /api/applications/:id
 * @access  Private (Students can only see their own application)
 */
export const getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const currentUserId = (req.user._id || req.user.id).toString();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    const application = await Application.findById(id)
      .populate('job', 'title company location jobType salary applicationDeadline description requiredSkills')
      .populate('student', 'name email college degree branch graduationYear phone');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Authorization check: Students can only view their own applications
    const appStudentId = application.student._id
      ? application.student._id.toString()
      : application.student.toString();

    if (req.user.role !== 'admin' && appStudentId !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this application'
      });
    }

    return res.status(200).json({
      success: true,
      application
    });
  } catch (error) {
    console.error(`Get Application By ID Error: ${error.message}`);
    next(error);
  }
};
