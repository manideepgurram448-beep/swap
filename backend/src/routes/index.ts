/**
 * SWAP backend — API router (Phase 1 scaffolding).
 *
 * Mounts every sub-router documented in `docs/api.md`. In Phase 1 all
 * handlers are 501 stubs — only `/health` returns real data.
 */
import { Router } from "express";
import adminRouter from "./admin.routes";
import aiRouter from "./ai.routes";
import authRouter from "./auth.routes";
import faceRouter from "./face.routes";
import likesRouter from "./likes.routes";
import matchesRouter from "./matches.routes";
import messagesRouter from "./messages.routes";
import paymentsRouter from "./payments.routes";
import profilesRouter from "./profiles.routes";
import reportsRouter from "./reports.routes";
import usersRouter from "./users.routes";

export const router = Router();

/** Liveness probe — the only implemented endpoint in Phase 1. */
router.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "swap-backend", phase: 1 });
});

router.use("/auth", authRouter);
router.use("/profiles", profilesRouter);
router.use("/likes", likesRouter);
// Same router serves both collections so POST /api/passes resolves.
router.use("/passes", likesRouter);
router.use("/matches", matchesRouter);
router.use("/messages", messagesRouter);
router.use("/ai", aiRouter);
router.use("/face", faceRouter);
router.use("/users", usersRouter);
router.use("/reports", reportsRouter);
router.use("/payments", paymentsRouter);
router.use("/admin", adminRouter);

export default router;
