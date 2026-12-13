import { ObjectId } from "mongodb";

export interface IBranch {
  _id: ObjectId;
  branchCode: string;
  name: string;
  address: string;
  district: string;
  area: string;
  phone: string;
}
