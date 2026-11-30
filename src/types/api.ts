export type ApiErrorCode =
  | "INVALID_JSON"
  | "PAYLOAD_TOO_LARGE"
  | "VALIDATION_ERROR"
  | "INVALID_DATES"
  | "NOT_FOUND"
  | "ROOM_NOT_FOUND"
  | "UNAVAILABLE"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export type ClientErrorCode = ApiErrorCode | "NETWORK_ERROR";

export interface ApiErrorBody<TCode extends string = ApiErrorCode> {
  code: TCode;
  message: string;
  fields?: Record<string, string>;
  unavailableDates?: string[];
}

export type ApiErrorDetails = Pick<ApiErrorBody, "fields" | "unavailableDates">;

export interface ApiSuccess<T> {
  data: T;
}

export interface ApiFailure {
  error: ApiErrorBody;
}

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ApiErrorBody<ClientErrorCode> };

export interface HealthReport {
  status: "ok" | "degraded";
  database: "up" | "down";
  timestamp: string;
}
