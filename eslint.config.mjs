import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: [
      "src/server/**/*.ts",
      "src/app/api/**/*.ts",
      "src/app/admin/**/*.{ts,tsx}",
      "src/components/admin/**/*.tsx",
      "src/components/rooms/**/*.tsx",
      "src/hooks/**/*.ts",
      "src/lib/**/*.ts",
      "src/proxy.ts",
      "scripts/**/*.ts",
    ],
    rules: {
      complexity: ["error", 10],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
  ]),
]);

export default eslintConfig;
