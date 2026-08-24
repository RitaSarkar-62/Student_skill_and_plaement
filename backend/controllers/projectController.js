import Project from '../models/Project.js';

/**
 * Helper to normalize technologies array
 */
const formatTechnologies = (tech) => {
  if (Array.isArray(tech)) {
    return tech.map(t => t.trim()).filter(Boolean);
  }
  if (typeof tech === 'string') {
    return tech.split(',').map(t => t.trim()).filter(Boolean);
  }
  return [];
};

/**
 * @desc    Get all projects for the logged-in student
 * @route   GET /api/projects
 * @access  Private (JWT Protected)
 */
export const getProjects = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const projects = await Project.find({ user: userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects
    });
  } catch (error) {
    console.error(`Get Projects Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Create a new project for the logged-in student
 * @route   POST /api/projects
 * @access  Private (JWT Protected)
 */
export const createProject = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { title, description, technologies, githubUrl, liveUrl } = req.body;

    // Validate required fields
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both project title and description'
      });
    }

    const techArray = formatTechnologies(technologies);

    const project = await Project.create({
      user: userId,
      title: title.trim(),
      description: description.trim(),
      technologies: techArray,
      githubUrl: githubUrl ? githubUrl.trim() : '',
      liveUrl: liveUrl ? liveUrl.trim() : ''
    });

    return res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project
    });
  } catch (error) {
    console.error(`Create Project Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Update a project
 * @route   PUT /api/projects/:id
 * @access  Private (JWT Protected)
 */
export const updateProject = async (req, res, next) => {
  try {
    const userId = (req.user._id || req.user.id).toString();
    const { id } = req.params;
    const { title, description, technologies, githubUrl, liveUrl } = req.body;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Ensure student only updates their own project
    if (project.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to modify this project'
      });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Project title cannot be empty'
        });
      }
      project.title = title.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Project description cannot be empty'
        });
      }
      project.description = description.trim();
    }

    if (technologies !== undefined) {
      project.technologies = formatTechnologies(technologies);
    }

    if (githubUrl !== undefined) {
      project.githubUrl = githubUrl.trim();
    }

    if (liveUrl !== undefined) {
      project.liveUrl = liveUrl.trim();
    }

    const updatedProject = await project.save();

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      project: updatedProject
    });
  } catch (error) {
    console.error(`Update Project Error: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Delete a project
 * @route   DELETE /api/projects/:id
 * @access  Private (JWT Protected)
 */
export const deleteProject = async (req, res, next) => {
  try {
    const userId = (req.user._id || req.user.id).toString();
    const { id } = req.params;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Ensure student only deletes their own project
    if (project.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this project'
      });
    }

    await project.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
      id
    });
  } catch (error) {
    console.error(`Delete Project Error: ${error.message}`);
    next(error);
  }
};
