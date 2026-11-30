import { NextResponse } from "next/server";
import { MAX_JSON_BODY_BYTES } from "@/server/constants";
import { AppError, describeError } from "@/server/errors";
import type { ApiFailure, ApiSuccess } from "@/types";

export function jsonData<T>(data: T, init?: ResponseInit) {
  return NextResponse.json<ApiSuccess<T>>({ data }, init);
}

export function jsonError(error: AppError, init?: ResponseInit) {
  return NextResponse.json<ApiFailure>(
    { error: error.toBody() },
    { ...init, status: error.status }
  );
}

export function handleRouteError(error: unknown, context: string) {
  if (error instanceof AppError) return jsonError(error);

  console.error(`[api] ${context} failed`, describeError(error));
  return jsonError(
    new AppError(
      "INTERNAL_ERROR",
      "Something went wrong on our side. Please try again or contact us directly."
    )
  );
}

export function rateLimitedResponse(retryAfterSeconds: number) {
  return jsonError(
    new AppError("RATE_LIMITED", "Too many requests. Please try again in a few minutes."),
    { headers: { "Retry-After": String(retryAfterSeconds) } }
  );
}

export async function readJsonBody(request: Request): Promise<unknown> {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_JSON_BODY_BYTES) throw payloadTooLarge();

  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > MAX_JSON_BODY_BYTES) {
    throw payloadTooLarge();
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new AppError("INVALID_JSON", "Request body must be valid JSON.");
  }
}

/** Caddy replaces any client-sent X-Forwarded-For, so the first entry is the real client address. */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}

function payloadTooLarge() {
  return new AppError("PAYLOAD_TOO_LARGE", "Request body is too large.");
}
