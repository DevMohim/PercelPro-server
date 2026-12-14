import type { Response } from "express";

export interface SuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message = "Success",
  statusCode = 200,
): Response => {
  const body: SuccessResponse<T> = { success: true, message, data };
  return res.status(statusCode).json(body);
};

export const sendNoContent = (res: Response): Response => res.status(204).send();
