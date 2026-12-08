/**
 * Profile routes — implemented in Phase 4 (database & profiles).
 * Authorization: Firebase ID token required.
 */
import { Router } from "express";

const router = Router();

// GET /api/profiles/me — the signed-in user's full profile.
router.get("/me", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /profiles/me will be implemented in Phase 4 (profiles).",
    },
  });
});

// PUT /api/profiles/me — update the signed-in user's profile.
router.put("/me", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "PUT /profiles/me will be implemented in Phase 4 (profiles).",
    },
  });
});

// GET /api/profiles/discover — discoverable profiles matching the filters.
router.get("/discover", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /profiles/discover will be implemented in Phase 4 (profiles).",
    },
  });
});

export default router;
