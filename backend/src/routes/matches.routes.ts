/**
 * Match routes — implemented in Phase 4 (matching).
 * Authorization: Firebase ID token required.
 */
import { Router } from "express";

const router = Router();

// GET /api/matches — the signed-in user's mutual matches.
router.get("/", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /matches will be implemented in Phase 4 (matching).",
    },
  });
});

export default router;
