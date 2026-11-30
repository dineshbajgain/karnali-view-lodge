import { describe, expect, it } from "vitest";
import { getDummyPasswordHash, hashPassword, verifyPassword } from "@/server/auth/password";

describe("password hashing", () => {
  it("verifies the right password and rejects others", async () => {
    const hash = await hashPassword("correct horse battery");

    expect(hash).toMatch(/^scrypt\$16384\$8\$1\$/);
    expect(hash).not.toContain("correct horse battery");
    expect(await verifyPassword("correct horse battery", hash)).toBe(true);
    expect(await verifyPassword("wrong password!", hash)).toBe(false);
  });

  it("salts every hash", async () => {
    expect(await hashPassword("same password")).not.toBe(await hashPassword("same password"));
  });

  it("rejects malformed or weak stored hashes", async () => {
    const [, , , , salt, key] = (await hashPassword("pw")).split("$");
    const shortKey = Buffer.alloc(16).toString("base64");

    expect(await verifyPassword("pw", `bcrypt$16384$8$1$${salt}$${key}`)).toBe(false);
    expect(await verifyPassword("pw", `scrypt$16384$8$1$${salt}`)).toBe(false);
    expect(await verifyPassword("pw", `scrypt$abc$8$1$${salt}$${key}`)).toBe(false);
    expect(await verifyPassword("pw", `scrypt$16384$8$1$${salt}$${shortKey}`)).toBe(false);
  });

  it("reuses one dummy hash for unknown accounts", async () => {
    const first = getDummyPasswordHash();
    expect(getDummyPasswordHash()).toBe(first);
    expect(await verifyPassword("anything", await first)).toBe(false);
  });
});
