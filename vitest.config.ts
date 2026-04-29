import { defineConfig } from "vitest/config";
import { packageSourceAlias, projectSrcAlias } from "./vite.aliases";

export default defineConfig({
  plugins: [projectSrcAlias(), packageSourceAlias()],
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["projects/**/*.spec.ts", "packages/**/*.spec.ts"],
  },
});
