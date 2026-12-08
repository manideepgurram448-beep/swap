/**
 * SWAP backend — environment configuration (Phase 1 scaffolding).
 *
 * ⚠️  SECRETS: every value in this module is read ONLY on the server.
 *     Never import this module from browser code and never expose these
 *     values to the frontend bundle. Only values prefixed with `NEXT_PUBLIC_`
 *     (frontend) are safe to ship to a client.
 */
import dotenv from "dotenv";
import { z } from "zod";

// Load variables from `.env` into `process.env` before validating.
dotenv.config();

/**
 * NOTE (Phase 1): integrations below are not used by the Phase 1 stub routes,
 * so they are OPTIONAL here and default to an empty string. This lets the
 * backend boot locally with no real secrets configured. Each integration's
 * phase will tighten its own validation when it is actually wired up:
 *   - Phase 2 → DATABASE_URL, JWT_SECRET, FIREBASE_*
 *   - Phase 3 → GEMINI_API_KEY, CLOUDINARY_*
 *   - Phase 7 → RAZORPAY_*, STRIPE_*
 * Use `isConfigured(env.X)` to check whether a value is actually present.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),

  // PostgreSQL connection string (Phase 4 — Prisma).
  DATABASE_URL: z.string().default(""),

  // Auth (Phase 2).
  JWT_SECRET: z.string().default(""),

  // Google Gemini / AI Matchmaker (Phase 3).
  GEMINI_API_KEY: z.string().default(""),
  GEMINI_MODEL: z.string().default("gemini-2.5-flash"),

  // OpenAI (optional AI provider — used when set, otherwise Google Gemini).
  OPENAI_API_KEY: z.string().default(""),
  OPENAI_MODEL: z.string().default("gpt-4o"),

  // Firebase Admin SDK (Phase 2).
  FIREBASE_PROJECT_ID: z.string().default(""),
  FIREBASE_CLIENT_EMAIL: z.string().default(""),
  FIREBASE_PRIVATE_KEY: z.string().default(""),

  // Cloudinary media uploads (Phase 3 / Phase 6).
  CLOUDINARY_CLOUD_NAME: z.string().default(""),
  CLOUDINARY_API_KEY: z.string().default(""),
  CLOUDINARY_API_SECRET: z.string().default(""),

  // Razorpay payments (Phase 7).
  RAZORPAY_KEY_ID: z.string().default(""),
  RAZORPAY_KEY_SECRET: z.string().default(""),
  RAZORPAY_WEBHOOK_SECRET: z.string().default(""),

  // Stripe payments (Phase 7).
  STRIPE_SECRET_KEY: z.string().default(""),
  STRIPE_WEBHOOK_SECRET: z.string().default(""),

  // Comma-separated list of admin emails. May be empty in Phase 1.
  ADMIN_EMAILS: z.string().default(""),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  // Fail fast with a readable, secret-free summary of what is wrong.
  // (Only variable names and messages are printed — never the values.)
  console.error("[env] Invalid environment configuration:");
  for (const issue of parsed.error.issues) {
    console.error(`  - ${issue.path.join(".") || "(root)"}: ${issue.message}`);
  }
  throw new Error("Invalid environment configuration — see the errors above.");
}

/** Fully-validated, strongly-typed environment configuration. */
export const env = parsed.data;

/** Convenience flag for production-only behaviour. */
export const isProd = env.NODE_ENV === "production";

/** True when an optional integration's value is actually present. */
export function isConfigured(value: string | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export type Env = typeof env;
