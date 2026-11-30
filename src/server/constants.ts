import type { ApiErrorCode } from "@/types";

export const ADMIN_BASE_PATH = "/admin";
export const ADMIN_LOGIN_PATH = "/admin/login";

export const SESSION_COOKIE_NAME = "kvl_admin_session";
export const SESSION_ISSUER = "karnali-view-lodge";
export const SESSION_TTL_SECONDS = 60 * 60 * 8;

export const RATE_LIMITS = {
  enquiry: { limit: 5, windowMs: 10 * 60 * 1000 },
  availability: { limit: 60, windowMs: 60 * 1000 },
  login: { limit: 5, windowMs: 15 * 60 * 1000 },
} as const;
export const RATE_LIMIT_MAX_KEYS = 10_000;

export const REFERENCE_PREFIX = "KV-";
export const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const REFERENCE_LENGTH = 6;
export const REFERENCE_MAX_ATTEMPTS = 5;

export const PASSWORD_MIN_LENGTH = 12;
export const SCRYPT_PARAMS = {
  cost: 16384,
  blockSize: 8,
  parallelization: 1,
  keyLength: 64,
  saltLength: 16,
} as const;

export const MAX_JSON_BODY_BYTES = 10 * 1024;
export const AVAILABILITY_MAX_RANGE_DAYS = 366;
export const ADMIN_LIST_LIMIT = 100;

export const DB_POOL_SIZE = 10;
export const DB_HEALTH_TIMEOUT_MS = 2000;

export const RESEND_API_URL = "https://api.resend.com/emails";
export const NOTIFICATION_TIMEOUT_MS = 5000;

export const API_ERROR_STATUS: Record<ApiErrorCode, number> = {
  INVALID_JSON: 400,
  VALIDATION_ERROR: 400,
  INVALID_DATES: 400,
  NOT_FOUND: 404,
  ROOM_NOT_FOUND: 404,
  UNAVAILABLE: 409,
  PAYLOAD_TOO_LARGE: 413,
  RATE_LIMITED: 429,
  INTERNAL_ERROR: 500,
};
