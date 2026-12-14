import { Router } from "express";
import branchRouter from "../modules/branch/branch.route.js";

const apiRouter = Router();

apiRouter.use("/branches", branchRouter);

export default apiRouter;
