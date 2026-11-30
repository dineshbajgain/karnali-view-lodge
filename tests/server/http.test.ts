import { afterEach, describe, expect, it, vi } from "vitest";
import { AppError } from "@/server/errors";
import {
  getClientIp,
  handleRouteError,
  jsonData,
  jsonError,
  rateLimitedResponse,
  readJsonBody,
} from "@/server/http";

afterEach(() => vi.restoreAllMocks());

function requestWith(body: string, headers: Record<string, string> = {}): Request {
  return { headers: new Headers(headers), text: async () => body } as unknown as Request;
}

describe("JSON responses", () => {
  it("wraps data in a `data` envelope", async () => {
    const response = jsonData({ ok: 1 }, { status: 201 });
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ data: { ok: 1 } });
  });

  it("uses the error's status and body", async () => {
    const response = jsonError(new AppError("NOT_FOUND", "Missing"));
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: { code: "NOT_FOUND", message: "Missing" } });
  });

  it("passes AppErrors through and hides unexpected ones", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(handleRouteError(new AppError("ROOM_NOT_FOUND", "x"), "Test").status).toBe(404);

    const response = handleRouteError(new Error("guest Sita +9779801234567"), "Test");
    expect(response.status).toBe(500);
    expect((await response.json()).error.code).toBe("INTERNAL_ERROR");
    expect(log).toHaveBeenCalledWith("[api] Test failed", { name: "Error" });
    expect(JSON.stringify(log.mock.calls)).not.toContain("9779801234567");
  });

  it("sets Retry-After on rate-limited responses", async () => {
    const response = rateLimitedResponse(42);
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("42");
    expect((await response.json()).error.code).toBe("RATE_LIMITED");
  });
});

describe("readJsonBody", () => {
  it("parses JSON bodies", async () => {
    expect(await readJsonBody(requestWith('{"a":1}'))).toEqual({ a: 1 });
  });

  it("rejects invalid JSON", async () => {
    await expect(readJsonBody(requestWith("{oops"))).rejects.toMatchObject({
      code: "INVALID_JSON",
      status: 400,
    });
  });

  it("rejects bodies over the limit, declared or actual", async () => {
    await expect(
      readJsonBody(requestWith("{}", { "content-length": "999999" }))
    ).rejects.toMatchObject({ code: "PAYLOAD_TOO_LARGE" });
    await expect(
      readJsonBody(requestWith(JSON.stringify({ a: "x".repeat(20_000) })))
    ).rejects.toMatchObject({ code: "PAYLOAD_TOO_LARGE", status: 413 });
  });
});

describe("getClientIp", () => {
  it("prefers the first X-Forwarded-For entry, then X-Real-IP", () => {
    expect(getClientIp(new Headers({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" }))).toBe(
      "203.0.113.5"
    );
    expect(getClientIp(new Headers({ "x-real-ip": " 198.51.100.7 " }))).toBe("198.51.100.7");
    expect(getClientIp(new Headers({ "x-forwarded-for": "", "x-real-ip": "1.2.3.4" }))).toBe(
      "1.2.3.4"
    );
    expect(getClientIp(new Headers())).toBe("unknown");
  });
});
