import { describe, expect, it } from "vitest";
import { REFERENCE_ALPHABET } from "@/server/constants";
import { escapeLikePattern, generateReference, getFormString } from "@/server/helpers";

describe("generateReference", () => {
  it("creates a KV- code without look-alike characters", () => {
    for (let attempt = 0; attempt < 100; attempt += 1) {
      expect(generateReference()).toMatch(/^KV-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/);
    }
  });

  it("uses the injected random source", () => {
    expect(generateReference(() => 0)).toBe(`KV-${REFERENCE_ALPHABET[0].repeat(6)}`);
  });
});

describe("escapeLikePattern", () => {
  it("escapes LIKE wildcards and backslashes", () => {
    expect(escapeLikePattern("100%_off\\")).toBe("100\\%\\_off\\\\");
    expect(escapeLikePattern("Sita")).toBe("Sita");
  });
});

describe("getFormString", () => {
  it("returns strings and ignores files or missing keys", () => {
    const formData = new FormData();
    formData.set("email", "admin@example.com");
    formData.set("upload", new Blob(["x"]));

    expect(getFormString(formData, "email")).toBe("admin@example.com");
    expect(getFormString(formData, "upload")).toBeUndefined();
    expect(getFormString(formData, "missing")).toBeUndefined();
  });
});
