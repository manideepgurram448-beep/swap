/**
 * Messaging routes — implemented in Phase 5 (realtime chat, Socket.IO).
 * Authorization: Firebase ID token required.
 *
 * Real-time typing indicators and read receipts are delivered over Socket.IO
 * (see `src/sockets/index.ts`); these REST endpoints cover history + sending.
 */
import { Router } from "express";

const router = Router();

// GET /api/messages/:matchId — message history for a match.
router.get("/:matchId", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "GET /messages/:matchId will be implemented in Phase 5 (messaging).",
    },
  });
});

// POST /api/messages/:matchId — send a message to a match.
router.post("/:matchId", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /messages/:matchId will be implemented in Phase 5 (messaging).",
    },
  });
});

export default router;
