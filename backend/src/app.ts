/**
 * SWAP backend — Express application (Phase 1 scaffolding).
 *
 * Wires the global middleware stack and mounts the API router at "/api".
 * Business logic is not implemented yet — every route returns 501 except
 * `/health`.
 */
import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import { apiLimiter } from "./middleware/rate-limit";
import { router } from "./routes";

export const app = express();

// Security headers, CORS (credentials enabled) and response compression.
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(compression());

// JSON body parser. NOTE: the payment webhook (Phase 7) must receive the RAW
// request body to verify provider signatures — this global JSON parser will be
// bypassed for that single route (TODO: mount express.raw() before this line
// for /api/payments/webhook in Phase 7).
app.use(express.json({ limit: "1mb" }));

// Global rate limiting.
app.use(apiLimiter);

// Root-level liveness probe (the router also exposes /api/health).
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "swap-backend", phase: 1 });
});

// All API routes.
app.use("/api", router);

// 404 + terminal error handler (must be last).
app.use(notFoundHandler);
app.use(errorHandler);
