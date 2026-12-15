import { Router } from "express";
import branchRouter from "../modules/branch/branch.route.js";
import usersRouter from "../modules/users/users.route.js";

const apiRouter = Router();

apiRouter.use("/branches", branchRouter);
apiRouter.use("/users", usersRouter);

export default apiRouter;
