/**
 * SWAP backend — Google Gemini client (Phase 3, stubbed in Phase 1).
 *
 * ⚠️  The API key is read from the SERVER environment only
 *     (`env.GEMINI_API_KEY`). It must NEVER be exposed to the frontend or
 *     committed to the repository.
 *
 * This module is consumed from Phase 3 (AI Matchmaker) onwards.
 */
import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env";

/** Model id used for the AI Matchmaker (configurable via GEMINI_MODEL). */
export const GEMINI_MODEL = env.GEMINI_MODEL;

let client: GoogleGenAI | null = null;

/**
 * Lazily create (and cache) the Gemini client singleton.
 * Kept lazy so the SDK is only initialised when the AI features are used.
 */
export function getGeminiClient(): GoogleGenAI {
  if (!client) {
    client = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  }
  return client;
}
