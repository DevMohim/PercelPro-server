import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";
import { ZodError } from "zod";
import { env } from "../../config/env.js";
import { AppError } from "./AppError.js";

interface ErrorResponseBody {
  success: false;
  code: string;
  message: string;
  details?: unknown;
  stack?: string;
}

interface DuplicateKeyError {
  code: number;
  keyValue?: Record<string, unknown>;
}

const isDuplicateKeyError = (error: unknown): error is DuplicateKeyError =>
  typeof error === "object" && error !== null && (error as { code?: unknown }).code === 11000;

const isJsonParseError = (error: SyntaxError): boolean =>
  "body" in error && (error as SyntaxError & { body?: unknown }).body !== undefined;

const mapError = (error: unknown): AppError => {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof ZodError) {
    const details = error.issues.map((issue) => ({
      path: issue.path.join(".") || "(root)",
      message: issue.message,
      code: issue.code,
    }));
    return AppError.badRequest("Validation failed", details);
  }

  if (error instanceof mongoose.Error.ValidationError) {
    const details = Object.values(error.errors).map((fieldError) => ({
      path: fieldError.path,
      message: fieldError.message,
    }));
    return AppError.badRequest("Validation failed", details);
  }

  if (error instanceof mongoose.Error.CastError) {
    return AppError.badRequest(`Invalid value for "${error.path}"`);
  }

  if (isDuplicateKeyError(error)) {
    return AppError.conflict(
      "A record with the same unique value already exists",
      error.keyValue ?? undefined,
    );
  }

  if (error instanceof SyntaxError && isJsonParseError(error)) {
    return AppError.badRequest("Malformed JSON payload");
  }

  return new AppError(500, "Internal server error", {
    code: "INTERNAL_ERROR",
    isOperational: false,
  });
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  const appError = mapError(error);

  if (!appError.isOperational) {
    console.error("Unexpected error:", error);
  }

  if (res.headersSent) {
    next(error);
    return;
  }

  const body: ErrorResponseBody = {
    success: false,
    code: appError.code,
    message: appError.message,
  };

  if (appError.isOperational && appError.details !== undefined) {
    body.details = appError.details;
  }

  if (!env.isProduction && error instanceof Error && error.stack) {
    body.stack = error.stack;
  }

  res.status(appError.statusCode).json(body);
};
