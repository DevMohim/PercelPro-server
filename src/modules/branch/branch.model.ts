import { ObjectId } from "mongodb";
import mongoose, { Schema} from "mongoose";

export interface IBranch {
  _id: ObjectId;
  branchCode: string;
  name: string;
  address: string;
  district: string;
  area: string;
  phone: string;
}

const branchSchema = new Schema<IBranch>(
  {
    branchCode: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    district: {
      type: String,
      required: true,
    },
    area: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Branch = mongoose.model<IBranch>("Branch", branchSchema);

export default Branch;