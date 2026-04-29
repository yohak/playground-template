import { defineConfig } from "oxlint";

export default defineConfig({
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  ignorePatterns: ["dist/**", "node_modules/**"],
  plugins: ["eslint", "typescript", "unicorn", "oxc", "vitest"],
  rules: {
    "eslint/no-console": "warn",
    "eslint/no-debugger": "error",
  },
});
