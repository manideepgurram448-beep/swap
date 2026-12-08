/**
 * User safety routes — implemented in Phase 8 (safety & moderation).
 * Authorization: Firebase ID token required.
 */
import { Router } from "express";

const router = Router();

// POST /api/users/:id/block — block another user.
router.post("/:id/block", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /users/:id/block will be implemented in Phase 8 (safety).",
    },
  });
});

export default router;
