import type { QueryFilter } from "mongoose";
import { AppError } from "../../core/errors/AppError.js";
import Branch from "./branch.model.js";
import type {
  BranchDocument,
  BranchListFilters,
  IBranch,
  PaginatedResult,
} from "./branch.types.js";
import type { CreateBranchInput, UpdateBranchInput } from "./branch.validation.js";

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildFilter = (filters: BranchListFilters): QueryFilter<IBranch> => {
  const query: QueryFilter<IBranch> = {};

  if (filters.district) {
    query.district = new RegExp(escapeRegex(filters.district), "i");
  }

  if (filters.area) {
    query.area = new RegExp(escapeRegex(filters.area), "i");
  }

  if (filters.search) {
    const pattern = new RegExp(escapeRegex(filters.search), "i");
    query.$or = [{ branchCode: pattern }, { name: pattern }, { address: pattern }];
  }

  return query;
};

const create = async (input: CreateBranchInput): Promise<BranchDocument> => {
  const existing = await Branch.exists({ branchCode: input.branchCode });

  if (existing) {
    throw AppError.conflict(`Branch with code "${input.branchCode}" already exists`);
  }

  return Branch.create(input);
};

const findAll = async (filters: BranchListFilters): Promise<PaginatedResult<IBranch>> => {
  const query = buildFilter(filters);
  const skip = (filters.page - 1) * filters.limit;

  const [items, total] = await Promise.all([
    Branch.find(query).sort({ createdAt: -1 }).skip(skip).limit(filters.limit).lean<IBranch[]>(),
    Branch.countDocuments(query),
  ]);

  return {
    items,
    page: filters.page,
    limit: filters.limit,
    total,
    totalPages: Math.ceil(total / filters.limit),
  };
};

const findById = async (id: string): Promise<BranchDocument> => {
  const branch = await Branch.findById(id);

  if (!branch) {
    throw AppError.notFound(`Branch with id "${id}" not found`);
  }

  return branch;
};

const update = async (id: string, input: UpdateBranchInput): Promise<BranchDocument> => {
  if (input.branchCode) {
    const existing = await Branch.exists({ branchCode: input.branchCode, _id: { $ne: id } });

    if (existing) {
      throw AppError.conflict(`Branch with code "${input.branchCode}" already exists`);
    }
  }

  const branch = await Branch.findByIdAndUpdate(
    id,
    { $set: input },
    { new: true, runValidators: true },
  );

  if (!branch) {
    throw AppError.notFound(`Branch with id "${id}" not found`);
  }

  return branch;
};

const remove = async (id: string): Promise<void> => {
  const branch = await Branch.findByIdAndDelete(id);

  if (!branch) {
    throw AppError.notFound(`Branch with id "${id}" not found`);
  }
};

export const branchService = { create, findAll, findById, update, remove };
