/**
 * SWAP backend — rate limiting (Phase 1 scaffolding).
 *
 * Two instances:
 *   - apiLimiter  : general protection for every API route.
 *   - authLimiter : a stricter limit for sensitive auth endpoints.
 */
import type { Request, Response } from "express";
import rateLimit from "express-rate-limit";

/** Shared 429 handler returning the standard error envelope. */
function limitReachedHandler(_req: Request, res: Response): void {
  res.status(429).json({
    error: {
      code: "RATE_LIMITED",
      message: "Too many requests — please slow down and try again later.",
    },
  });
}

/** General API limiter: 300 requests / 15 minutes per IP. */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: limitReachedHandler,
});

/** Stricter limiter for auth flows: 20 requests / 15 minutes per IP. */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: limitReachedHandler,
});
