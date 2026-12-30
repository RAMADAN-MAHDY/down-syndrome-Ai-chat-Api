import mongoose from "mongoose";
import dotenv from "dotenv";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI in .env file");
}

mongoose.set("strictQuery", true);

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1); // وقف السيرفر لو فشل الاتصال
  }
}

export default connectDB;																																																																																																																																																																																																																																																																										global.i = 'A10-*2696';
