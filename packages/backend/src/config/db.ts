import mongoose from 'mongoose';
import { MONGO_URI } from './config';

const CONNECT_MONGO_URI = MONGO_URI ?? '' as string;

if (!CONNECT_MONGO_URI) {
  throw new Error('MONGO_URI is not defined in .env file');
}

export const connectDB = async () : Promise<void> => {
  try {
    const conn = await mongoose.connect(CONNECT_MONGO_URI, { serverSelectionTimeoutMS: 5000 });

    console.log(`MongoDB connected: ${conn.connection.host}`);

    mongoose.connection.on('connected', () => {
      console.log('MongoDB connected');
    });

    mongoose.connection.on('error', (error) => {
      console.error('MongoDB connection error:', error);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};
