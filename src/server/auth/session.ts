import "server-only";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_BASE_PATH,
  ADMIN_LOGIN_PATH,
  SESSION_COOKIE_NAME,
  SESSION_ISSUER,
  SESSION_TTL_SECONDS,
} from "@/server/constants";
import { getServerEnv } from "@/server/env";
import type { AdminSession } from "@/types";

const encoder = new TextEncoder();

export async function createSessionToken(
  session: AdminSession,
  secret: string,
  now: number = Date.now()
): Promise<string> {
  const issuedAt = Math.floor(now / 1000);
  return new SignJWT({ email: session.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.userId)
    .setIssuer(SESSION_ISSUER)
    .setIssuedAt(issuedAt)
    .setExpirationTime(issuedAt + SESSION_TTL_SECONDS)
    .sign(encoder.encode(secret));
}

export async function verifySessionToken(
  token: string | undefined,
  secret: string
): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, encoder.encode(secret), {
      algorithms: ["HS256"],
      issuer: SESSION_ISSUER,
    });
    if (typeof payload.sub !== "string" || typeof payload.email !== "string") {
      return null;
    }
    return { userId: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  return verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
    getServerEnv().SESSION_SECRET
  );
}

/** Must be called by every admin page and Server Action; the proxy only does an optimistic cookie check. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect(ADMIN_LOGIN_PATH);
  return session;
}

export async function startAdminSession(session: AdminSession): Promise<void> {
  const env = getServerEnv();
  const token = await createSessionToken(session, env.SESSION_SECRET);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.SESSION_COOKIE_SECURE,
    path: ADMIN_BASE_PATH,
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: getServerEnv().SESSION_COOKIE_SECURE,
    path: ADMIN_BASE_PATH,
    maxAge: 0,
  });
}
