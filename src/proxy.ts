import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { guardAdminRoute, isAdminPath } from "./server/auth/admin-guard";

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (isAdminPath(request.nextUrl.pathname)) return guardAdminRoute(request);
  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
