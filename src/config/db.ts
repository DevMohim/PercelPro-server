import { env } from "./env.js";
import mongoose from "mongoose";
import 'dotenv/config'


const uri = env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not defined in the environment variables.");
}

// export async function connectToMongoDB() {
//   try {
//     await mongoose.connect(uri);
//     console.log("You successfully connected to MongoDB!");
//   } catch (err) {
//     console.error("MongoDB connection failed:", error);
//     throw error;
//   }
// }
// export default connectToMongoDB;

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};
export default connectDB;