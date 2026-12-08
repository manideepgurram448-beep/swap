/**
 * SWAP backend — AI preference extraction schema (Phase 3, stubbed in Phase 1).
 *
 * Mirrors the frontend `ExtractedPreferences` type so Gemini's structured
 * output can be validated before it reaches the client.
 */
import { z } from "zod";

/** Zod schema for the preferences extracted from an AI Matchmaker conversation. */
export const extractedPreferencesSchema = z
  .object({
    ageMin: z.number().int().min(18).optional(),
    ageMax: z.number().int().max(100).optional(),
    interests: z.array(z.string()),
    maxDistanceKm: z.number().int().optional(),
    relationshipGoals: z.array(
      z.enum(["long_term", "short_term", "friendship", "casual", "open_to_everything"]),
    ),
    lifestyle: z.array(
      z.enum([
        "active",
        "relaxed",
        "social",
        "homebody",
        "health_focused",
        "foodie",
        "creative",
        "ambitious",
        "spiritual",
        "pet_lover",
      ]),
    ),
    notes: z.string().optional(),
    confidence: z.number().min(0).max(1),
  })
  .refine(
    (data) => data.ageMin === undefined || data.ageMax === undefined || data.ageMin <= data.ageMax,
    {
      message: "ageMin must be less than or equal to ageMax",
      path: ["ageMin"],
    },
  );

/** Inferred TypeScript type for validated extracted preferences. */
export type ExtractedPreferences = z.infer<typeof extractedPreferencesSchema>;
