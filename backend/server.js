import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import apiRoutes from './routes/apiRoutes.js';
import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Load environment variables from .env file (if running locally)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Cross-Origin Resource Sharing (CORS) for frontend requests
app.use(cors({
  origin: true,
  credentials: true
}));

// Parse incoming JSON request bodies
app.use(express.json());

// Serverless DB connection assurance middleware
app.use(async (req, res, next) => {
  // Skip DB check on root healthcheck endpoint
  if (req.path === '/') {
    return next();
  }

  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('Database connection failed for request:', req.path, error.message);
    res.status(503).json({
      success: false,
      message: 'Database connection failed. Please ensure MongoDB Atlas Network Access allows connections from anywhere (0.0.0.0/0).',
      error: error.message
    });
  }
});

// Root endpoint: GET /
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student Skill & Placement Portal API is running'
  });
});

// API Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Fallback 404 and global error handlers
app.use(notFound);
app.use(errorHandler);

// Only listen on port when running standalone / locally (not inside Vercel serverless environment)
if (!process.env.VERCEL) {
  connectDB().catch(console.error);
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

// Export Express app for Vercel serverless deployment
export default app;
