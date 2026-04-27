import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    outDir: "../../dist/projects/__PROJECT_NAME__",
    emptyOutDir: true,
  },
});
