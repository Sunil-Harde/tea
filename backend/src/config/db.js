
import mongoose from 'mongoose';
import { autoSeedAdmin } from '../utils/autoSeedAdmin.js';

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error('MONGO_URI is missing from environment variables');
    }

    const conn = await mongoose.connect(mongoUri);

    console.log(
      `[Database] MongoDB Connected: ${conn.connection.host}`
    );

    // Seed or verify default admin
    await autoSeedAdmin();

    console.log('[Database] Admin verification completed');

    return conn;
  } catch (error) {
    console.error(
      `[Database Error] Connection Failed: ${error.message}`
    );

    throw error;
  }
};
