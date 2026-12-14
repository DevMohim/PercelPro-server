import type { Request, RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../errors/AppError.js";

type RequestPart = "body" | "params" | "query";

export type ValidationSchemas = Partial<Record<RequestPart, ZodType>>;

const PARTS: readonly RequestPart[] = ["body", "params", "query"];

export const validate = (schemas: ValidationSchemas): RequestHandler => {
  return (req: Request, _res, next) => {
    for (const part of PARTS) {
      const schema = schemas[part];
      if (!schema) {
        continue;
      }

      const result = schema.safeParse(req[part]);

      if (!result.success) {
        const details = result.error.issues.map((issue) => ({
          path: [part, ...issue.path.map(String)].join("."),
          message: issue.message,
          code: issue.code,
        }));
        next(AppError.badRequest("Validation failed", details));
        return;
      }

      req.validated = { ...req.validated, [part]: result.data };
    }

    next();
  };
};
