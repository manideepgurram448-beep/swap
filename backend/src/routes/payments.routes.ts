/**
 * Payment routes — implemented in Phase 7 (Razorpay + Stripe).
 * Authorization: Firebase ID token required (except the webhook, which is
 * authenticated by the payment provider's signature instead).
 */
import { Router } from "express";

const router = Router();

// POST /api/payments/create — create a payment/subscription order.
router.post("/create", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /payments/create will be implemented in Phase 7 (payments).",
    },
  });
});

// POST /api/payments/webhook — provider callback; the single source of truth
// for payment status. Phase 7 will verify the provider signature on the raw body.
router.post("/webhook", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "POST /payments/webhook will be implemented in Phase 7 (payments).",
    },
  });
});

export default router;
