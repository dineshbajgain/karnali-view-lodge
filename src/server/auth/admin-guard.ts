import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_BASE_PATH,
  ADMIN_LOGIN_PATH,
  SESSION_COOKIE_NAME,
} from "@/server/constants";

export function isAdminPath(pathname: string): boolean {
  return pathname === ADMIN_BASE_PATH || pathname.startsWith(`${ADMIN_BASE_PATH}/`);
}

/** Optimistic check only (cookie present); pages and actions verify the signed session themselves. */
export function guardAdminRoute(request: NextRequest): NextResponse {
  const isLoginPage = request.nextUrl.pathname === ADMIN_LOGIN_PATH;
  const hasSessionCookie = request.cookies.has(SESSION_COOKIE_NAME);

  const response =
    isLoginPage || hasSessionCookie
      ? NextResponse.next()
      : NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url));

  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
