import { API_ERROR_STATUS } from "@/server/constants";
import type {
  ActionState,
  ApiErrorBody,
  ApiErrorCode,
  ApiErrorDetails,
  ErrorSummary,
} from "@/types";

export class AppError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number;
  readonly details: ApiErrorDetails;

  constructor(code: ApiErrorCode, message: string, details: ApiErrorDetails = {}) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = API_ERROR_STATUS[code];
    this.details = details;
  }

  toBody(): ApiErrorBody {
    return { code: this.code, message: this.message, ...this.details };
  }
}

/** Safe-to-log summary: driver errors can embed query parameters (guest names, phones), so only name and code are kept. */
export function describeError(error: unknown): ErrorSummary {
  if (!(error instanceof Error)) return { name: "UnknownError" };
  const code = getErrorCode(error) ?? getErrorCode(error.cause);
  return code ? { name: error.name, code } : { name: error.name };
}

export function toActionError(error: unknown): ActionState {
  if (error instanceof AppError) {
    return { status: "error", message: formatAppErrorMessage(error) };
  }
  console.error("[admin] Action failed", describeError(error));
  return { status: "error", message: "Something went wrong. Please try again." };
}

function formatAppErrorMessage(error: AppError): string {
  const { unavailableDates, fields } = error.details;
  if (unavailableDates?.length) {
    return `${error.message} (${unavailableDates.join(", ")})`;
  }
  const firstFieldError = fields ? Object.values(fields)[0] : undefined;
  return firstFieldError ? `${error.message} ${firstFieldError}` : error.message;
}

function getErrorCode(value: unknown): string | undefined {
  if (typeof value !== "object" || value === null || !("code" in value)) {
    return undefined;
  }
  return typeof value.code === "string" ? value.code : undefined;
}
