/**
 * SWAP backend — AI provider selection (SERVER ONLY).
 *
 * The AI features (face verification, and later the AI Matchmaker) are
 * provider-agnostic. This module decides which provider to use based on which
 * key is present in the environment:
 *
 *   1. OpenAI  — when `OPENAI_API_KEY` is set.
 *   2. Gemini  — when only `GEMINI_API_KEY` is set.
 *
 * Returns `null` when neither key is configured, so callers can fail with a
 * clear "not configured" error instead of making a broken request.
 */
import { env, isConfigured } from "../config/env";

export type AiProvider = "openai" | "gemini";

/** The AI provider to use, or `null` when none is configured. */
export function selectAiProvider(): AiProvider | null {
  if (isConfigured(env.OPENAI_API_KEY)) return "openai";
  if (isConfigured(env.GEMINI_API_KEY)) return "gemini";
  return null;
}
