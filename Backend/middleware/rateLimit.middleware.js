import { rateLimit } from "express-rate-limit";

/**
 * Creates an express-rate-limit middleware.
 * Uses MemoryStore in single-instance / local environments; for multi-instance
 * production deployments, attach a RedisStore (rate-limit-redis) via REDIS_URL.
 */
export function createRateLimiter({
  windowMs = 15 * 60 * 1000,
  max = 30,
  message = "Too many requests. Please try again later.",
} = {}) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message },
  });
}

export const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many authentication attempts. Please try again in 15 minutes.",
});

export const contactRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many contact submissions. Please try again later.",
});

export const apiRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: "Too many requests from this IP. Please slow down.",
});
