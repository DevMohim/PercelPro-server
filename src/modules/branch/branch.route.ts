import { Router } from "express";
import { getAllBranches } from "./branch.controller.js";

const BranchRouter = Router()

BranchRouter.get('/branches', getAllBranches)

export default BranchRouter