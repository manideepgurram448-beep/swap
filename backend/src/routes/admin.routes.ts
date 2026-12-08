/**
 * Admin routes — implemented in Phase 8 (moderation & admin).
 * Authorization: admin role (verified email in ADMIN_EMAILS).
 */
import { Router } from "express";

const router = Router();

// GET /api/admin/overview — platform metrics dashboard.
router.get("/overview", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /admin/overview will be implemented in Phase 8 (admin).",
    },
  });
});

// GET /api/admin/users — paginated user management list.
router.get("/users", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /admin/users will be implemented in Phase 8 (admin).",
    },
  });
});

// GET /api/admin/reports — moderation report queue.
router.get("/reports", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /admin/reports will be implemented in Phase 8 (admin).",
    },
  });
});

export default router;
