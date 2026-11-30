import { describe, expect, it } from "vitest";
import { createRateLimiter } from "@/server/rate-limit";

describe("createRateLimiter", () => {
  it("allows requests up to the limit within a window", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });

    expect(limiter.check("a", 0)).toEqual({ allowed: true, remaining: 1, retryAfterSeconds: 0 });
    expect(limiter.check("a", 100)).toEqual({ allowed: true, remaining: 0, retryAfterSeconds: 0 });
    expect(limiter.check("a", 200)).toEqual({ allowed: false, remaining: 0, retryAfterSeconds: 1 });
    expect(limiter.check("b", 200).allowed).toBe(true);
  });

  it("opens a new window after the old one ends", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    limiter.check("a", 0);

    expect(limiter.check("a", 999).allowed).toBe(false);
    expect(limiter.check("a", 1000).allowed).toBe(true);
  });

  it("caps memory by evicting expired and then oldest keys", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 2 });
    limiter.check("a", 0);
    limiter.check("b", 1);
    expect(limiter.check("a", 2).allowed).toBe(false);

    limiter.check("c", 3);
    expect(limiter.check("a", 4).allowed).toBe(true);

    limiter.check("d", 5000);
    expect(limiter.check("c", 5001).allowed).toBe(true);
  });

  it("can be reset", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    limiter.check("a", 0);
    limiter.reset();

    expect(limiter.check("a", 1).allowed).toBe(true);
  });
});
