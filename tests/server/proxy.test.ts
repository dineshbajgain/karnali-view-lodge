import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import proxy from "@/proxy";
import { guardAdminRoute, isAdminPath } from "@/server/auth/admin-guard";

const BASE_URL = "http://localhost:3000";

describe("isAdminPath", () => {
  it("matches /admin and its sub-pages only", () => {
    expect(isAdminPath("/admin")).toBe(true);
    expect(isAdminPath("/admin/availability")).toBe(true);
    expect(isAdminPath("/administrator")).toBe(false);
    expect(isAdminPath("/en/rooms")).toBe(false);
  });
});

describe("guardAdminRoute", () => {
  it("redirects to the login page without a session cookie", () => {
    const response = guardAdminRoute(new NextRequest(`${BASE_URL}/admin`));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(`${BASE_URL}/admin/login`);
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("lets the login page and session holders through, still unindexed", () => {
    const loginPage = guardAdminRoute(new NextRequest(`${BASE_URL}/admin/login`));
    const signedIn = guardAdminRoute(
      new NextRequest(`${BASE_URL}/admin/availability`, {
        headers: { cookie: "kvl_admin_session=token" },
      })
    );

    for (const response of [loginPage, signedIn]) {
      expect(response.headers.get("x-middleware-next")).toBe("1");
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
  });
});

describe("proxy", () => {
  it("guards admin routes and leaves the rest to locale routing", async () => {
    const admin = await proxy(new NextRequest(`${BASE_URL}/admin`));
    const home = await proxy(new NextRequest(`${BASE_URL}/`));

    expect(admin.headers.get("location")).toBe(`${BASE_URL}/admin/login`);
    expect(home.headers.get("location")).toMatch(/\/en$/);
  });
});
