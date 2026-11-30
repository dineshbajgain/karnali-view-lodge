import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // next-intl's ESM build imports "next/server" without an extension, which only Vite can resolve.
    server: { deps: { inline: ["next-intl"] } },
    testTimeout: 20_000,
    hookTimeout: 30_000,
    coverage: {
      provider: "v8",
      include: [
        "src/server/**/*.ts",
        "src/app/api/**/*.ts",
        "src/app/admin/actions.ts",
        "src/proxy.ts",
        "src/lib/api-client.ts",
        "src/lib/booking-helpers.ts",
        "src/lib/date-helpers.ts",
        "src/lib/admin-helpers.ts",
      ],
      thresholds: {
        lines: 90,
        statements: 90,
        functions: 90,
        branches: 85,
      },
    },
  },
});
