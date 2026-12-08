/**
 * SWAP backend — authentication middleware stubs (Phase 1 scaffolding).
 *
 * Phase 2 will verify the `Authorization: Bearer <Firebase ID token>` header
 * with firebase-admin and populate `req.user`.
 *
 * ⚠️  These middleware NEVER trust a client-supplied user id (from a header,
 *     query string or body). The identity must always come from a verified
 *     Firebase ID token.
 */
import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      /** Populated by the auth middleware once a token has been verified. */
      user?: {
        uid: string;
        email?: string;
        isAdmin: boolean;
      };
    }
  }
}

/** Emails allowed to reach admin endpoints (lower-cased, trimmed). */
export const ADMIN_EMAILS: string[] = env.ADMIN_EMAILS.split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

/** Extract a bearer token from the Authorization header, if present. */
function readBearerToken(req: Request): string | null {
  const header = req.header("authorization");
  if (!header) return null;
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) return null;
  return token.trim() || null;
}

/** Phase 1 placeholder identity — replaced by a verified token in Phase 2. */
function attachPlaceholderUser(req: Request): void {
  req.user = { uid: "phase-1-placeholder", email: undefined, isAdmin: false };
}

/**
 * Require a valid Firebase ID token.
 * Phase 1: 401 when absent, 501 when present (verification lands in Phase 2).
 */
export function requireAuth(req: Request, res: Response, _next: NextFunction): void {
  const token = readBearerToken(req);
  if (!token) {
    res.status(401).json({
      error: { code: "UNAUTHENTICATED", message: "A Firebase ID token is required." },
    });
    return;
  }
  attachPlaceholderUser(req);
  res.status(501).json({
    error: {
      code: "AUTH_NOT_IMPLEMENTED",
      message: "Token verification is implemented in Phase 2.",
    },
  });
}

/**
 * Attach the caller when a token is present, but allow anonymous requests.
 * Phase 1: anonymous requests pass through; token-bearing requests get 501.
 */
export function optionalAuth(req: Request, res: Response, next: NextFunction): void {
  const token = readBearerToken(req);
  if (!token) {
    next();
    return;
  }
  attachPlaceholderUser(req);
  res.status(501).json({
    error: {
      code: "AUTH_NOT_IMPLEMENTED",
      message: "Token verification is implemented in Phase 2.",
    },
  });
}

/**
 * Require an authenticated admin.
 * Phase 2 will verify the token, then compare `req.user.email` against
 * {@link ADMIN_EMAILS}. Phase 1 returns 501.
 */
export function requireAdmin(req: Request, res: Response, _next: NextFunction): void {
  const token = readBearerToken(req);
  if (!token) {
    res.status(401).json({
      error: { code: "UNAUTHENTICATED", message: "A Firebase ID token is required." },
    });
    return;
  }
  res.status(501).json({
    error: {
      code: "ADMIN_NOT_IMPLEMENTED",
      message: "Admin authentication is implemented in Phase 2.",
    },
  });
}
