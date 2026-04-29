import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import { packageSourceAlias } from "../../vite.aliases";

export default defineConfig({
  plugins: [packageSourceAlias()],
  base: "./",
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "../../dist/projects/__PROJECT_NAME__",
    emptyOutDir: true,
  },
});
