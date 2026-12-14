import { describe, expect, it } from "vitest";
import {
  createBranchSchema,
  listBranchesQuerySchema,
  updateBranchSchema,
} from "../src/modules/branch/branch.validation";

const validBranch = {
  branchCode: "dha-01",
  name: "DHA Branch",
  address: "12 DHA Phase 1, Lahore",
  district: "Lahore",
  area: "DHA",
  phone: "+923001234567",
};

describe("createBranchSchema", () => {
  it("normalizes branch codes to uppercase", () => {
    const result = createBranchSchema.parse(validBranch);

    expect(result.branchCode).toBe("DHA-01");
  });

  it("rejects unknown fields", () => {
    const result = createBranchSchema.safeParse({ ...validBranch, isActive: true });

    expect(result.success).toBe(false);
  });

  it("rejects invalid phone numbers", () => {
    const result = createBranchSchema.safeParse({ ...validBranch, phone: "not-a-phone" });

    expect(result.success).toBe(false);
  });
});

describe("listBranchesQuerySchema", () => {
  it("applies pagination defaults", () => {
    expect(listBranchesQuerySchema.parse({})).toEqual({ page: 1, limit: 20 });
  });

  it("coerces string query values", () => {
    expect(listBranchesQuerySchema.parse({ page: "2", limit: "50" })).toMatchObject({
      page: 2,
      limit: 50,
    });
  });

  it("rejects out-of-range limits", () => {
    expect(listBranchesQuerySchema.safeParse({ limit: "1000" }).success).toBe(false);
  });
});

describe("updateBranchSchema", () => {
  it("requires at least one field", () => {
    expect(updateBranchSchema.safeParse({}).success).toBe(false);
  });

  it("accepts a partial update", () => {
    expect(updateBranchSchema.safeParse({ name: "Gulberg Branch" }).success).toBe(true);
  });
});
