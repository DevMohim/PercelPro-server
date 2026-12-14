import { z } from "zod";

const PHONE_PATTERN = /^\+?[0-9\s-]{7,20}$/;

const branchCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .min(2, "Branch code must be at least 2 characters")
  .max(20, "Branch code must be at most 20 characters");

export const createBranchSchema = z.strictObject({
  branchCode: branchCodeSchema,
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  address: z.string().trim().min(5, "Address must be at least 5 characters").max(300),
  district: z.string().trim().min(2, "District must be at least 2 characters").max(80),
  area: z.string().trim().min(2, "Area must be at least 2 characters").max(80),
  phone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, "Phone number must contain 7-20 digits and may start with +"),
});

export const updateBranchSchema = createBranchSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const branchIdParamsSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid branch id"),
});

export const listBranchesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  district: z.string().trim().min(1).optional(),
  area: z.string().trim().min(1).optional(),
  search: z.string().trim().min(1).max(100).optional(),
});

export type CreateBranchInput = z.infer<typeof createBranchSchema>;
export type UpdateBranchInput = z.infer<typeof updateBranchSchema>;
export type BranchIdParams = z.infer<typeof branchIdParamsSchema>;
export type ListBranchesQuery = z.infer<typeof listBranchesQuerySchema>;
