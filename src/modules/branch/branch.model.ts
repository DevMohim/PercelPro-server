import mongoose, { Schema } from "mongoose";
import type { IBranch } from "./branch.types.js";

const branchSchema = new Schema<IBranch>(
  {
    branchCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      minlength: 2,
      maxlength: 20,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    district: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    area: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      match: [/^\+?[0-9\s-]{7,20}$/, "Invalid phone number"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

branchSchema.index({ district: 1, area: 1 });

const Branch = mongoose.model<IBranch>("Branch", branchSchema);

export default Branch;
