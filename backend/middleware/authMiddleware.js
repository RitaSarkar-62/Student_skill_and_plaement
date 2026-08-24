import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Protect routes: verify JWT token and attach user to req.user
 */
export const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;

  // 1. Read Authorization header and expect "Bearer <token>"
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      // 2. Extract token string
      token = authHeader.split(' ')[1];

      // 3. Verify JWT token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'student_portal_jwt_secret_key_2026'
      );

      // 4. Extract user ID and role, and attach user information to req.user (excluding password)
      if (mongoose.connection.readyState === 1) {
        try {
          const user = await User.findById(decoded.id).select('-password');
          if (user) {
            req.user = user;
          } else {
            req.user = {
              id: decoded.id,
              _id: decoded.id,
              role: decoded.role,
              name: decoded.name || ''
            };
          }
        } catch (dbError) {
          req.user = {
            id: decoded.id,
            _id: decoded.id,
            role: decoded.role,
            name: decoded.name || ''
          };
        }
      } else {
        req.user = {
          id: decoded.id,
          _id: decoded.id,
          role: decoded.role,
          name: decoded.name || ''
        };
      }

      return next();
    } catch (error) {
      console.error(`JWT Verification Error: ${error.message}`);
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token is invalid or expired'
      });
    }
  }

  // 5. Reject requests without token
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no Bearer token provided in Authorization header'
    });
  }
};

/**
 * Restrict access to specific roles
 * @param {...string} roles Allowed roles (e.g. 'admin', 'officer')
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: User role '${req.user?.role || 'unknown'}' is not authorized to perform this action`
      });
    }
    next();
  };
};

/**
 * Restrict access to admin role only
 */
export const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied: Admin role required'
    });
  }
  next();
};

