import mongoose from "mongoose";
import { env } from "./env.js";

const DB_STATES: Record<number, string> = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
  99: "uninitialized",
};

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      dbName: env.DB_NAME,
      serverSelectionTimeoutMS: 10_000,
    });
    console.log(`MongoDB connected (database: ${mongoose.connection.name})`);
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};

export const disconnectDB = async (): Promise<void> => {
  await mongoose.disconnect();
  console.log("MongoDB disconnected");
};

export const getDatabaseStatus = (): { state: string; connected: boolean } => {
  const readyState = mongoose.connection.readyState;
  return {
    state: DB_STATES[readyState] ?? "unknown",
    connected: readyState === 1,
  };
};

export default connectDB;
