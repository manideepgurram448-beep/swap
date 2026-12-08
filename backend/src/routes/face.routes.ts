/**
 * Face-verification routes — powers the app-lock screen.
 *
 * POST /api/face/verify  → verifies a camera frame with the active AI provider
 * (OpenAI when OPENAI_API_KEY is set, otherwise Google Gemini).
 *
 * Requires an AI provider key. When none is configured the endpoint fails with
 * a clear 503 so the client can fall back to PIN unlock instead of silently
 * "passing".
 */
import { Router } from "express";
import { z } from "zod";
import { FACE_CONFIDENCE_THRESHOLD, verifyFace } from "../ai/face-verify";
import { selectAiProvider } from "../ai/provider";
import { createError } from "../middleware/error-handler";

const router = Router();

/** ~6 MB base64 ceiling (≈4.5 MB decoded) — comfortably above a webcam frame. */
const verifyBodySchema = z.object({
  image: z.string().min(32).max(6_000_000),
  mimeType: z
    .enum(["image/jpeg", "image/png", "image/webp"])
    .default("image/jpeg"),
});

/** Accepts either a raw base64 string or a `data:` URL. */
function normalizeImage(image: string, fallbackMime: string) {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/i.exec(image);
  if (match) {
    return { mimeType: match[1], data: match[2] };
  }
  return { mimeType: fallbackMime, data: image };
}

// POST /api/face/verify — verify one camera frame.
router.post("/verify", async (req, res, next) => {
  try {
    if (!selectAiProvider()) {
      throw createError(
        503,
        "FACE_UNLOCK_NOT_CONFIGURED",
        "Face recognition is not configured on the server. Add OPENAI_API_KEY or GEMINI_API_KEY to backend/.env and restart.",
      );
    }

    const parsed = verifyBodySchema.safeParse(req.body);
    if (!parsed.success) {
      throw createError(400, "INVALID_IMAGE", "A base64 image is required.", {
        issues: parsed.error.issues.map((i) => i.path.join(".") || "(root)"),
      });
    }

    const { data, mimeType } = normalizeImage(
      parsed.data.image,
      parsed.data.mimeType,
    );
    const verdict = await verifyFace(data, mimeType);

    const verified =
      verdict.faceDetected &&
      verdict.live &&
      verdict.confidence >= FACE_CONFIDENCE_THRESHOLD;

    res.json({ verified, ...verdict });
  } catch (err) {
    next(err);
  }
});

export default router;
