import { RATE_LIMITS, RATE_LIMIT_MAX_KEYS } from "@/server/constants";
import type { RateLimitBucket, RateLimiter, RateLimitOptions } from "@/types";

/** Fixed-window limiter held in process memory; correct for the single app container this site runs as. */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = RATE_LIMIT_MAX_KEYS,
}: RateLimitOptions): RateLimiter {
  const buckets = new Map<string, RateLimitBucket>();

  function evict(now: number) {
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(key);
    }
    const overflow = buckets.size - maxKeys + 1;
    if (overflow > 0) {
      for (const key of [...buckets.keys()].slice(0, overflow)) buckets.delete(key);
    }
  }

  return {
    check(key, now = Date.now()) {
      const bucket = buckets.get(key);

      if (!bucket || bucket.resetAt <= now) {
        if (!bucket && buckets.size >= maxKeys) evict(now);
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
      }

      if (bucket.count >= limit) {
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000),
        };
      }

      bucket.count += 1;
      return { allowed: true, remaining: limit - bucket.count, retryAfterSeconds: 0 };
    },
    reset() {
      buckets.clear();
    },
  };
}

export const enquiryRateLimiter = createRateLimiter(RATE_LIMITS.enquiry);
export const availabilityRateLimiter = createRateLimiter(RATE_LIMITS.availability);
export const loginRateLimiter = createRateLimiter(RATE_LIMITS.login);
