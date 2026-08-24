import mongoose from 'mongoose';

let isConnected = false;

/**
 * Connect to MongoDB Atlas via Mongoose
 * Includes connection caching for serverless environments (Vercel)
 */
const connectDB = async () => {
  // If already connected, reuse existing connection
  if (isConnected || mongoose.connection.readyState === 1) {
    return;
  }

  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri || mongoUri === 'YOUR_MONGODB_CONNECTION_STRING') {
      console.log('⚠️  [MongoDB] MONGO_URI is not configured in environment variables.');
      return;
    }

    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    isConnected = conn.connections[0].readyState === 1;
    console.log(`MongoDB connected successfully to host: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
  }
};

export default connectDB;
