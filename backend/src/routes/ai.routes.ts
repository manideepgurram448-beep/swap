/**
 * AI Matchmaker routes — implemented in Phase 3 (Google Gemini).
 * Authorization: Firebase ID token required.
 */
import { Router } from "express";

const router = Router();

// POST /api/ai/matchmaker — conversational preference-gathering chat.
router.post("/matchmaker", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /ai/matchmaker will be implemented in Phase 3 (AI Matchmaker).",
    },
  });
});

// POST /api/ai/preferences/confirm — persist the confirmed preferences.
router.post("/preferences/confirm", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /ai/preferences/confirm will be implemented in Phase 3 (AI Matchmaker).",
    },
  });
});

// GET /api/ai/recommendations — explainable AI recommendations.
router.get("/recommendations", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /ai/recommendations will be implemented in Phase 3 (AI Matchmaker).",
    },
  });
});

export default router;
