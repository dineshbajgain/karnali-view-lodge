interface StoredCookie {
  value: string;
  options: Record<string, unknown>;
}

/** Minimal stand-in for the `cookies()` store from next/headers. */
export function createCookieStore() {
  const jar = new Map<string, StoredCookie>();
  return {
    jar,
    get(name: string) {
      const cookie = jar.get(name);
      return cookie ? { name, value: cookie.value } : undefined;
    },
    set(name: string, value: string, options: Record<string, unknown> = {}) {
      jar.set(name, { value, options });
    },
  };
}

/** `redirect()` throws in Next.js; the mock throws this so tests can assert the target. */
export class RedirectSignal extends Error {
  constructor(readonly url: string) {
    super(`Redirect to ${url}`);
  }
}
