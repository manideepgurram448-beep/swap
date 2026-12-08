/* ==================================================================
   SWAP — face verification client
   ------------------------------------------------------------------
   Unlike `services/api.ts` (Phase-1 mock data), this module calls the
   REAL backend endpoint POST /api/face/verify, which runs Gemini vision
   server-side. The API key never reaches the browser.
   ================================================================== */

export interface FaceVerdict {
  /** true when the server accepted the frame as a live human face. */
  verified: boolean;
  faceDetected: boolean;
  live: boolean;
  confidence: number;
  reason: string;
}

/** Error carrying the backend's machine-readable error code. */
export class FaceVerifyError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "FaceVerifyError";
    this.code = code;
  }
}

const BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000"
).replace(/\/+$/, "");

/**
 * Sends one camera frame (as a `data:` URL) to the backend for verification.
 * Throws {@link FaceVerifyError} with a user-safe message on any failure.
 */
export async function verifyFaceWithBackend(
  dataUrl: string,
): Promise<FaceVerdict> {
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}/api/face/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: dataUrl }),
    });
  } catch {
    throw new FaceVerifyError(
      "NETWORK",
      "Couldn't reach the backend. Make sure the server is running, then try again.",
    );
  }

  const payload = (await res.json().catch(() => null)) as
    | (FaceVerdict & { error?: { code?: string; message?: string } })
    | null;

  if (!res.ok) {
    throw new FaceVerifyError(
      payload?.error?.code ?? "UNKNOWN",
      payload?.error?.message ?? `Face verification failed (HTTP ${res.status}).`,
    );
  }

  if (!payload || typeof payload.verified !== "boolean") {
    throw new FaceVerifyError(
      "BAD_RESPONSE",
      "The server returned an unexpected response.",
    );
  }

  return payload;
}
