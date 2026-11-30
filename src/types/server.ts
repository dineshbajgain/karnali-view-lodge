export interface ServerEnv {
  DATABASE_URL: string;
  SESSION_SECRET: string;
  SESSION_COOKIE_SECURE: boolean;
  RESEND_API_KEY?: string;
  NOTIFY_EMAIL_FROM?: string;
  NOTIFY_EMAIL_TO?: string;
}

export interface NotificationConfig {
  apiKey: string;
  from: string;
  to: string;
}

export interface RateLimitOptions {
  limit: number;
  windowMs: number;
  maxKeys?: number;
}

export interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check(key: string, now?: number): RateLimitResult;
  reset(): void;
}

export interface ErrorSummary {
  name: string;
  code?: string;
}
