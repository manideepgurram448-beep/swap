/**
 * Likes & passes routes — implemented in Phase 4 (matching).
 * Authorization: Firebase ID token required.
 *
 * This single router is mounted at BOTH `/likes` and `/passes` in
 * `routes/index.ts`, so both collections resolve through these handlers.
 */
import { Router } from "express";

const router = Router();

// POST /api/likes — create a like.
router.post("/", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /likes will be implemented in Phase 4 (matching).",
    },
  });
});

// POST /api/passes — create a pass.
router.post("/passes", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /passes will be implemented in Phase 4 (matching).",
    },
  });
});

export default router;
