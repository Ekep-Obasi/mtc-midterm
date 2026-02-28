import mongoose from "mongoose";
import dotenv from "dotenv";
import { config } from "../config/index.js";

dotenv.config();

// connect to MongoDB atlas
export const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};
