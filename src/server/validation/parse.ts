import type { ZodError, ZodType } from "zod";
import { AppError } from "@/server/errors";

export function parseOrThrow<T>(schema: ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (result.success) return result.data;

  throw new AppError("VALIDATION_ERROR", "Some details are missing or invalid.", {
    fields: toFieldErrors(result.error),
  });
}

function toFieldErrors(error: ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "input";
    fields[key] ??= issue.message;
  }
  return fields;
}
