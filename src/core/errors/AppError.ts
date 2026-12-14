interface AppErrorOptions {
  code?: string;
  details?: unknown;
  isOperational?: boolean;
}

export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly details?: unknown;
  readonly isOperational: boolean;

  constructor(statusCode: number, message: string, options: AppErrorOptions = {}) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = options.code ?? "APP_ERROR";
    this.details = options.details;
    this.isOperational = options.isOperational ?? true;
    Error.captureStackTrace?.(this, AppError);
  }

  static badRequest(message = "Bad request", details?: unknown): AppError {
    return new AppError(400, message, { code: "BAD_REQUEST", details });
  }

  static notFound(message = "Resource not found"): AppError {
    return new AppError(404, message, { code: "NOT_FOUND" });
  }

  static conflict(message = "Resource already exists", details?: unknown): AppError {
    return new AppError(409, message, { code: "CONFLICT", details });
  }
}
