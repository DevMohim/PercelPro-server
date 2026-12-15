import { Schema, model, Document } from "mongoose";
import type { IUser } from "./users.types.js";

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [120, "Name must be at most 120 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
    },
    role: {
      type: String,
      enum: ["merchant", "customer", "branch-operator"],
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "pending", "suspended"],
      default: "pending",
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\+?[0-9\s-]{7,20}$/, "Invalid phone number"],
    },
    accountType: {
      type: String,
      enum: ["merchant", "customer", "branch-operator"],
      required: true,
    },
    /** Merchant-specific info */
    merchantInfo: {
      type: {
        businessName: { type: String, required: true },
        businessType: { type: String, required: true },
        contactPerson: { type: String, required: true },
      },
      default: {},
    },
    /** Branch-operator-specific info */
    branchInfo: {
      type: {
        branchCode: { type: String, required: true, uppercase: true, trim: true },
        name: { type: String, required: true, trim: true },
        address: { type: String, required: true, trim: true },
        district: { type: String, required: true, trim: true },
        area: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true, match: [/^\+?[0-9\s-]{7,20}$/, "Invalid phone number"] },
      },
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Index for role-based queries
userSchema.index({ role: 1, status: 1 });
userSchema.index({ accountType: 1, role: 1 });

export interface UserDocument extends Document {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const User = model<IUser>("User", userSchema);

export default User;