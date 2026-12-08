/**
 * SWAP backend — OpenAI client (optional AI provider, SERVER ONLY).
 *
 * Used when `OPENAI_API_KEY` is set, so the AI features can run on OpenAI
 * (gpt-4o) instead of — or alongside — Google Gemini. See `./provider.ts` for
 * how the active provider is chosen.
 *
 * ⚠️  The API key is read from the SERVER environment only
 *     (`env.OPENAI_API_KEY`). It must NEVER be exposed to the frontend or
 *     committed to the repository.
 */
import OpenAI from "openai";
import { env } from "../config/env";

/** Model id used for AI features when the OpenAI provider is active. */
export const OPENAI_MODEL = env.OPENAI_MODEL;

let client: OpenAI | null = null;

/**
 * Lazily create (and cache) the OpenAI client singleton.
 * Kept lazy so the SDK is only initialised when the AI features are used.
 */
export function getOpenAIClient(): OpenAI {
  if (!client) {
    client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  }
  return client;
}
