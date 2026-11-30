import "server-only";
import { z } from "zod";
import type { NotificationConfig, ServerEnv } from "@/types";

const emptyToUndefined = (value: unknown) => (value === "" ? undefined : value);

const optionalText = z.preprocess(emptyToUndefined, z.string().trim().optional());

const serverEnvSchema: z.ZodType<ServerEnv> = z.object({
  DATABASE_URL: z.string().trim().min(1),
  SESSION_SECRET: z.string().min(32),
  SESSION_COOKIE_SECURE: z
    .preprocess(emptyToUndefined, z.enum(["true", "false"]).optional())
    .transform((value) =>
      value ? value === "true" : process.env.NODE_ENV === "production"
    ),
  RESEND_API_KEY: optionalText,
  NOTIFY_EMAIL_FROM: optionalText,
  NOTIFY_EMAIL_TO: optionalText,
});

let cachedEnv: ServerEnv | undefined;

/** Validates server env lazily so `next build` never needs runtime secrets. Errors name variables, never values. */
export function getServerEnv(): ServerEnv {
  if (cachedEnv) return cachedEnv;

  const result = serverEnvSchema.safeParse(process.env);
  if (!result.success) {
    const names = new Set(result.error.issues.map((issue) => String(issue.path[0])));
    throw new Error(
      `Invalid or missing environment variables: ${[...names].join(", ")}`
    );
  }

  cachedEnv = result.data;
  return cachedEnv;
}

export function resetServerEnvCache(): void {
  cachedEnv = undefined;
}

export function getNotificationConfig(
  env: ServerEnv = getServerEnv()
): NotificationConfig | null {
  const { RESEND_API_KEY, NOTIFY_EMAIL_FROM, NOTIFY_EMAIL_TO } = env;
  if (!RESEND_API_KEY || !NOTIFY_EMAIL_FROM || !NOTIFY_EMAIL_TO) return null;
  return { apiKey: RESEND_API_KEY, from: NOTIFY_EMAIL_FROM, to: NOTIFY_EMAIL_TO };
}
