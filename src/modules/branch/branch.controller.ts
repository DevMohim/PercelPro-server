import type { Request, Response } from "express";
import { sendNoContent, sendSuccess } from "../../core/utils/response.js";
import { branchService } from "./branch.service.js";
import type {
  BranchIdParams,
  CreateBranchInput,
  ListBranchesQuery,
  UpdateBranchInput,
} from "./branch.validation.js";

export const listBranches = async (req: Request, res: Response): Promise<void> => {
  const query = req.validated?.query as ListBranchesQuery;
  const result = await branchService.findAll(query);
  sendSuccess(res, result, "Branches fetched successfully");
};

export const createBranch = async (req: Request, res: Response): Promise<void> => {
  const input = req.validated?.body as CreateBranchInput;
  const branch = await branchService.create(input);
  sendSuccess(res, branch, "Branch created successfully", 201);
};

export const getBranch = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.validated?.params as BranchIdParams;
  const branch = await branchService.findById(id);
  sendSuccess(res, branch, "Branch fetched successfully");
};

export const updateBranch = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.validated?.params as BranchIdParams;
  const input = req.validated?.body as UpdateBranchInput;
  const branch = await branchService.update(id, input);
  sendSuccess(res, branch, "Branch updated successfully");
};

export const deleteBranch = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.validated?.params as BranchIdParams;
  await branchService.remove(id);
  sendNoContent(res);
};
