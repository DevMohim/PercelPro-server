import { Router } from "express";
import { validate } from "../../core/middleware/validate.js";
import {
  createBranch,
  deleteBranch,
  getBranch,
  listBranches,
  updateBranch,
} from "./branch.controller.js";
import {
  branchIdParamsSchema,
  createBranchSchema,
  listBranchesQuerySchema,
  updateBranchSchema,
} from "./branch.validation.js";

const branchRouter = Router();

branchRouter
  .route("/")
  .get(validate({ query: listBranchesQuerySchema }), listBranches)
  .post(validate({ body: createBranchSchema }), createBranch);

branchRouter
  .route("/:id")
  .get(validate({ params: branchIdParamsSchema }), getBranch)
  .patch(validate({ params: branchIdParamsSchema, body: updateBranchSchema }), updateBranch)
  .delete(validate({ params: branchIdParamsSchema }), deleteBranch);

export default branchRouter;
