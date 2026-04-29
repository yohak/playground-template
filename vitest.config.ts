import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

function projectSrcAlias(): Plugin {
  return {
    name: "project-src-alias",
    enforce: "pre",
    resolveId(source, importer) {
      if (!source.startsWith("@/") || !importer) {
        return null;
      }

      const normalizedImporter = importer.split(path.sep).join("/");
      const match = normalizedImporter.match(/\/(projects|templates)\/([^/]+)\/src\//);

      if (!match) {
        return null;
      }

      const [, workspaceDir, projectName] = match;
      const basePath = path.resolve(rootDir, workspaceDir, projectName, "src", source.slice(2));
      const candidates = [
        basePath,
        `${basePath}.ts`,
        `${basePath}.tsx`,
        path.join(basePath, "index.ts"),
      ];

      return candidates.find((candidate) => existsSync(candidate)) ?? null;
    },
  };
}

export default defineConfig({
  plugins: [projectSrcAlias()],
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["projects/**/*.spec.ts", "packages/**/*.spec.ts"],
  },
});
