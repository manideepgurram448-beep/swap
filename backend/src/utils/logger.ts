import pino from "pino";

/**
 * Application logger (pino).
 * The level can be overridden with the LOG_LEVEL environment variable and
 * defaults to "info". Kept independent of `config/env` so logging works even
 * when environment validation fails at boot.
 */
export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
});
