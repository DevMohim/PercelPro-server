import type { Request, Response } from "express";
import { sendSuccess } from "../../core/utils/response.js";
import {
  createUser,
  findUsersByRole,
  findAllUsers,
  findUserById,
  updateUser,
  deleteUser,
} from "./users.service.js";

export const listUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const query = (req as any)?.validated?.query;
    const result = await findAllUsers(query);
    sendSuccess(res, result, "Users fetched successfully");
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Internal server error",
    });
  }
};

export const getUsersByRole = async (req: Request, res: Response): Promise<void> => {
  try {
    const { role } = (req as any)?.params;
    const { status, search } = (req as any)?.query;

    const roleEnum = role as "merchant" | "customer" | "branch-operator";

    const users = await findUsersByRole(roleEnum, {
      status: status as "active" | "pending" | "suspended",
      search: search as string | undefined,
    });

    sendSuccess(res, users, `Users with role ${role} fetched successfully`);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Internal server error",
    });
  }
};

export const createUserCtrl = async (req: Request, res: Response): Promise<void> => {
  try {
    const input = req.validated?.body;
    const user = await createUser(input as any);
    sendSuccess(res, user, "User created successfully", 201);
  } catch (error: any) {
    res.status(409).json({
      success: false,
      message: error.message || "User already exists",
    });
  }
};

export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = (req as any)?.params;
    const user = await findUserById(id);
    sendSuccess(res, user, "User fetched successfully");
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || "User not found",
    });
  }
};

export const updateUserCtrl = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = (req as any)?.params;
    const input = req.validated?.body;
    const user = await updateUser(id, input as any);
    sendSuccess(res, user, "User updated successfully");
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || "User not found",
    });
  }
};

export const deleteUserCtrl = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = (req as any)?.params;
    await deleteUser(id);
    sendSuccess(res, null, "User deleted successfully");
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || "User not found",
    });
  }
};