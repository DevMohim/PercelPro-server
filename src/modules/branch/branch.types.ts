import type { HydratedDocument } from "mongoose";

export interface IBranch {
  branchCode: string;
  name: string;
  address: string;
  district: string;
  area: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BranchDocument = HydratedDocument<IBranch>;

export interface BranchListFilters {
  page: number;
  limit: number;
  district?: string;
  area?: string;
  search?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
