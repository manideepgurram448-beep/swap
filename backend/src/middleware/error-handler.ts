/**
 * SWAP backend — error handling (Phase 1 scaffolding).
 *
 * Every error response uses the same envelope:
 *   { error: { code, message, details? } }
 */
import type { NextFunction, Request, Response } from "express";
import { isProd } from "../config/env";
import { logger } from "../utils/logger";

/** Shape of the standard API error envelope. */
export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

/** Error carrying an HTTP status and a machine-readable code. */
export class ApiError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(statusCode: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

/** Convenience factory for creating an {@link ApiError}. */
export function createError(
  statusCode: number,
  code: string,
  message: string,
  details?: unknown,
): ApiError {
  return new ApiError(statusCode, code, message, details);
}

/** 404 handler for unmatched routes. */
export function notFoundHandler(req: Request, res: Response): void {
  const body: ApiErrorBody = {
    error: {
      code: "NOT_FOUND",
      message: `Route not found: ${req.method} ${req.originalUrl}`,
    },
  };
  res.status(404).json(body);
}

/**
 * Terminal Express error middleware (must keep all 4 arguments so Express
 * recognises it as an error handler).
 */
export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- required arity
  _next: NextFunction,
): void {
  const isApiError = err instanceof ApiError;
  const statusCode = isApiError ? err.statusCode : 500;
  const code = isApiError ? err.code : "INTERNAL_ERROR";

  // Log full details server-side (never sent to the client).
  logger.error(
    { err, method: req.method, url: req.originalUrl, statusCode },
    "request failed",
  );

  // Intentional errors keep their message. Unexpected errors are hidden in
  // production so internal details never leak to clients.
  const message = isApiError
    ? err.message
    : isProd
      ? "Internal server error"
      : err instanceof Error
        ? err.message
        : "Internal server error";

  const body: ApiErrorBody = {
    error: {
      code,
      message,
      ...(isApiError && err.details !== undefined ? { details: err.details } : {}),
    },
  };

  res.status(statusCode).json(body);
}
