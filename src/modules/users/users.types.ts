import type { HydratedDocument } from "mongoose";

export type UserRole = "merchant" | "customer" | "branch-operator";

export interface IBranchInfo {
  branchCode: string;
  name: string;
  address: string;
  district: string;
  area: string;
  phone: string;
}

export interface IMerchantInfo {
  accountType: "merchant";
  businessName: string;
  businessType: string;
  contactPerson: string;
}

export interface ICustomerInfo {
  accountType: "customer";
}

export interface IUser {
  name: string;
  email: string;
  emailVerified: boolean;
  password: string;
  createdAt: Date;
  updatedAt: Date;
  role: UserRole;
  status: "active" | "pending" | "suspended";
  phone: string;
  accountType: "merchant" | "customer" | "branch-operator";
  /** Merchant-specific info */
  merchantInfo?: IMerchantInfo;
  /** Branch-operator-specific info */
  branchInfo?: IBranchInfo;
}

export type UserDocument = HydratedDocument<IUser>;

export interface UserFilters {
  role?: UserRole;
  status?: "active" | "pending" | "suspended";
  search?: string;
}

export interface UserListQuery {
  page: number;
  limit: number;
  role?: UserRole;
  status?: "active" | "pending" | "suspended";
  search?: string;
}

export interface PaginatedUserResult {
  items: IUser[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}