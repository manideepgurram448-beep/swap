/**
 * SWAP backend — face verification via AI vision (SERVER ONLY).
 *
 * Used by the app-lock screen: the frontend captures a camera frame and posts
 * it as a base64 image; this module asks the active AI provider (OpenAI when
 * `OPENAI_API_KEY` is set, otherwise Google Gemini) to decide whether the frame
 * shows exactly one live human face. The API key never leaves the server.
 *
 * ⚠️  DEMO-GRADE, best-effort check — NOT a certified liveness, identity or
 *     age-verification product and must never be used for legal identity.
 */
import { z } from "zod";
import { createError } from "../middleware/error-handler";
import { GEMINI_MODEL, getGeminiClient } from "./gemini";
import { OPENAI_MODEL, getOpenAIClient } from "./openai";
import { selectAiProvider } from "./provider";

/** Structured verdict returned by the model. */
export const faceVerdictSchema = z.object({
  faceDetected: z.boolean(),
  live: z.boolean(),
  confidence: z.number().min(0).max(1),
  reason: z.string().min(1).max(300),
});

export type FaceVerdict = z.infer<typeof faceVerdictSchema>;

/** Minimum confidence for a frame to count as a verified live face. */
export const FACE_CONFIDENCE_THRESHOLD = 0.6;

const INSTRUCTION = [
  "You are the face-verification service for a dating app's app-lock screen.",
  "Examine the attached camera frame and return a JSON object with exactly these keys:",
  '- "faceDetected": true only if there is exactly ONE clearly visible real human face.',
  '- "live": true only if it looks like a live person — NOT a photo of a photo,',
  "  a printed picture, a poster, or a replay on another screen. Be conservative.",
  '- "confidence": a number from 0 to 1 for how sure you are about "faceDetected".',
  '- "reason": one short, plain-language sentence explaining the verdict.',
  "If no face is visible, set faceDetected and live to false and keep confidence low.",
  "Return ONLY the JSON object — no markdown, no extra text.",
].join("\n");

/** Ask OpenAI (gpt-4o vision) for a raw JSON verdict. */
async function requestOpenAiVerdict(
  base64Data: string,
  mimeType: string,
): Promise<string | undefined> {
  const client = getOpenAIClient();
  const completion = await client.chat.completions.create({
    model: OPENAI_MODEL,
    temperature: 0,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: INSTRUCTION },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Verify the face in this frame and reply with the JSON object.",
          },
          {
            type: "image_url",
            image_url: { url: `data:${mimeType};base64,${base64Data}` },
          },
        ],
      },
    ],
  });
  return completion.choices[0]?.message?.content ?? undefined;
}

/** Ask Google Gemini for a raw JSON verdict. */
async function requestGeminiVerdict(
  base64Data: string,
  mimeType: string,
): Promise<string | undefined> {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: [
      {
        role: "user",
        parts: [
          { text: INSTRUCTION },
          { inlineData: { mimeType, data: base64Data } },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      temperature: 0,
    },
  });
  return response.text;
}

/**
 * Send one camera frame to the active AI provider and return a validated
 * verdict. Throws a `503 FACE_UNLOCK_NOT_CONFIGURED` when no provider key is
 * present, so the client can fall back to PIN unlock rather than silently pass.
 *
 * @param base64Data raw base64 image data (no `data:` prefix)
 * @param mimeType   e.g. "image/jpeg"
 */
export async function verifyFace(
  base64Data: string,
  mimeType: string,
): Promise<FaceVerdict> {
  const provider = selectAiProvider();
  if (!provider) {
    throw createError(
      503,
      "FACE_UNLOCK_NOT_CONFIGURED",
      "Face recognition is not configured on the server. Add OPENAI_API_KEY or GEMINI_API_KEY to backend/.env and restart.",
    );
  }

  let raw: string | undefined;
  try {
    raw =
      provider === "openai"
        ? await requestOpenAiVerdict(base64Data, mimeType)
        : await requestGeminiVerdict(base64Data, mimeType);
  } catch (err) {
    // Never surface the provider's raw message to the client.
    throw createError(
      502,
      "FACE_VERIFY_UPSTREAM_ERROR",
      "The face-verification service could not be reached. Please try again.",
      { cause: err instanceof Error ? err.message : String(err) },
    );
  }

  if (!raw) {
    throw createError(
      502,
      "FACE_VERIFY_EMPTY",
      "Face verification returned no result. Please try again.",
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw createError(
      502,
      "FACE_VERIFY_BAD_RESULT",
      "Face verification returned an unreadable result.",
    );
  }

  const result = faceVerdictSchema.safeParse(parsed);
  if (!result.success) {
    throw createError(
      502,
      "FACE_VERIFY_BAD_RESULT",
      "Face verification returned an unexpected result.",
      { issues: result.error.issues.map((i) => i.path.join(".") || "(root)") },
    );
  }

  return result.data;
}
