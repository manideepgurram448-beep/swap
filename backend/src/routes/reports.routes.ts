/**
 * Report routes — implemented in Phase 8 (safety & moderation).
 * Authorization: Firebase ID token required.
 */
import { Router } from "express";

const router = Router();

// POST /api/reports — file a report against a user.
router.post("/", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /reports will be implemented in Phase 8 (safety & moderation).",
    },
  });
});

export default router;
