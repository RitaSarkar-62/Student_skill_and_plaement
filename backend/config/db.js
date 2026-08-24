import mongoose from 'mongoose';

let cachedPromise = null;

/**
 * Connect to MongoDB Atlas via Mongoose with cached promise for serverless environments (Vercel)
 */
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (cachedPromise) {
    return cachedPromise;
  }

  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri === 'YOUR_MONGODB_CONNECTION_STRING') {
    console.warn('⚠️  [MongoDB] MONGO_URI is not configured in environment variables.');
    return;
  }

  cachedPromise = mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
    bufferCommands: false,
  }).catch(err => {
    cachedPromise = null;
    console.error(`MongoDB connection error: ${err.message}`);
    throw err;
  });

  return cachedPromise;
};

export default connectDB;
