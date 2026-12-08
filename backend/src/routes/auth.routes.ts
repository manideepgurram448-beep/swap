/**
 * Authentication routes — implemented in Phase 2 (Firebase Auth).
 * Authorization: public (the token is verified here).
 */
import { Router } from "express";

const router = Router();

// POST /api/auth/verify — exchange a Firebase ID token for a session.
router.post("/verify", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /auth/verify will be implemented in Phase 2 (authentication).",
    },
  });
});

export default router;
