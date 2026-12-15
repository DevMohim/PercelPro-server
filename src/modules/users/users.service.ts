import type { CreateUserInput, UpdateUserInput } from "./users.validate.js";
import type { IUser, PaginatedUserResult } from "./users.types.js";
import User from "./users.model.js";

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildFilter = (filters: {
  role?: "merchant" | "customer" | "branch-operator";
  status?: "active" | "pending" | "suspended";
  search?: string;
}): import("mongoose").QueryFilter<IUser> => {
  const query: import("mongoose").QueryFilter<IUser> = {};

  if (filters.role) {
    query.role = filters.role;
  }

  if (filters.status) {
    query.status = filters.status;
  }

  if (filters.search) {
    const pattern = new RegExp(escapeRegex(filters.search), "i");
    query.$or = [
      { name: pattern },
      { email: pattern },
      { "merchantInfo.businessName": pattern },
      { "branchInfo.name": pattern },
    ];
  }

  return query;
};

export const createUser = async (
  input: CreateUserInput
): Promise<IUser> => {
  const existingUser = await User.findOne({ email: input.email });

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  const user = new User(input);
  return user.save();
};

export const findUsersByRole = async (
  role: "merchant" | "customer" | "branch-operator",
  filters?: { status?: "active" | "pending" | "suspended"; search?: string }
): Promise<IUser[]> => {
  const query: import("mongoose").QueryFilter<IUser> = { role };

  if (filters?.status) {
    query.status = filters.status;
  }

  if (filters?.search) {
    const pattern = new RegExp(escapeRegex(filters.search), "i");
    query.$or = [
      { name: pattern },
      { email: pattern },
      { "merchantInfo.businessName": pattern },
      { "branchInfo.name": pattern },
    ];
  }

  return User.find(query)
    .sort({ createdAt: -1 })
    .lean<IUser[]>();
};

export const findAllUsers = async (
  filters: {
    page?: number;
    limit?: number;
    role?: "merchant" | "customer" | "branch-operator";
    status?: "active" | "pending" | "suspended";
    search?: string;
  }
): Promise<PaginatedUserResult> => {
  const query = buildFilter(filters);
  const page = filters.page || 1;
  const limit = filters.limit || 10;
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    User.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean<IUser[]>(),
    User.countDocuments(query),
  ]);

  return {
    items,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
};

export const countUsersByRole = async (
  role: "merchant" | "customer" | "branch-operator"
): Promise<{ role: "merchant" | "customer" | "branch-operator"; count: number }> => {
  const count = await User.countDocuments({ role });
  return { role, count };
};

export const findUserById = async (id: string): Promise<IUser> => {
  const user = await User.findById(id).lean<IUser>();

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

export const updateUser = async (
  id: string,
  input: UpdateUserInput
): Promise<IUser> => {
  const user = await User.findByIdAndUpdate(id, input, { new: true, runValidators: true });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

export const deleteUser = async (id: string): Promise<void> => {
  const user = await User.findByIdAndDelete(id);

  if (!user) {
    throw new Error("User not found");
  }
};