import { Router } from "express";
import { validate } from "../../core/middleware/validate.js";
import {
  createUserSchema,
  updateUserSchema,
  listUsersQuerySchema,
  userIdParamsSchema,
} from "./users.validate.js";
import {
  listUsers,
  createUserCtrl,
  getUserById,
  updateUserCtrl,
  deleteUserCtrl,
  getUsersByRole,
} from "./users.controller.js";

const usersRouter = Router();

usersRouter.get("/", validate({ query: listUsersQuerySchema }), listUsers);
usersRouter.post("/", validate({ body: createUserSchema }), createUserCtrl);
usersRouter.get("/:id", validate({ params: userIdParamsSchema }), getUserById);
usersRouter.patch(
  "/:id",
  validate({
    params: userIdParamsSchema,
    body: updateUserSchema.partial(),
  }),
  updateUserCtrl
);
usersRouter.delete(
  "/:id",
  validate({ params: userIdParamsSchema }),
  deleteUserCtrl
);
usersRouter.get("/role/:role", getUsersByRole);

export default usersRouter;