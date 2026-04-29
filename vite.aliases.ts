import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

export function packageSourceAlias(): Plugin {
  return {
    name: "package-source-alias",
    enforce: "pre",
    resolveId(source) {
      const match = source.match(/^@packages\/([^/]+)$/);

      if (!match) {
        return null;
      }

      const packageIndex = path.resolve(rootDir, "packages", match[1], "src", "index.ts");

      return existsSync(packageIndex) ? packageIndex : null;
    },
  };
}

export function projectSrcAlias(): Plugin {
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
