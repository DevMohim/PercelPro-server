import { z } from "zod";

const PHONE_PATTERN = /^\+?[0-9\s-]{7,20}$/;

export const createUserSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(120, "Name must be at most 120 characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email format")
    .toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
  role: z.enum(["merchant", "customer", "branch-operator"]),
  status: z
    .enum(["active", "pending", "suspended"])
    .optional()
    .default("pending"),
  phone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, "Phone number must contain 7-20 digits and may start with +"),
  accountType: z.enum(["merchant", "customer", "branch-operator"]),

  /** Merchant-specific fields */
  merchantName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(120, "Business name must be at most 120 characters")
    .optional(),

  /** Branch-operator-specific fields */
  branchCode: z
    .string()
    .trim()
    .toUpperCase()
    .min(2, "Branch code must be at least 2 characters")
    .max(20, "Branch code must be at most 20 characters")
    .optional(),

  branchName: z
    .string()
    .trim()
    .min(2, "Branch name must be at least 2 characters")
    .max(120, "Branch name must be at most 120 characters")
    .optional(),

  branchAddress: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(300, "Address must be at most 300 characters")
    .optional(),

  branchDistrict: z
    .string()
    .trim()
    .min(2, "District must be at least 2 characters")
    .max(80, "District must be at most 80 characters")
    .optional(),

  branchArea: z
    .string()
    .trim()
    .min(2, "Area must be at least 2 characters")
    .max(80, "Area must be at most 80 characters")
    .optional(),

  contactPerson: z
    .string()
    .trim()
    .min(2, "Contact person must be at least 2 characters")
    .max(120, "Contact person must be at most 120 characters")
    .optional(),
});

export const updateUserSchema = createUserSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field must be provided",
  },
);

export const listUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  role: z
    .enum(["merchant", "customer", "branch-operator"])
    .optional(),
  status: z
    .enum(["active", "pending", "suspended"])
    .optional(),
  search: z.string().trim().max(100).optional(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export const userIdParamsSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user id"),
});

export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;