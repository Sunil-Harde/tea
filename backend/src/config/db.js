import mongoose from 'mongoose';
import dns from 'dns';
import { autoSeedAdmin } from '../utils/autoSeedAdmin.js';

// Configure reliable DNS servers for Atlas SRV resolution
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // ignore if runtime doesn't allow setting DNS servers
}

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/tiranga_tea';
    const conn = await mongoose.connect(mongoUri);
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);

    // Automatically seed/verify default admin on connection
    await autoSeedAdmin();
  } catch (error) {
    console.error(`[Database Error] Connection Failed: ${error.message}`);
    process.exit(1);
  }
};
