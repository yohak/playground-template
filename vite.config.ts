import { defineConfig } from "vite";
import { packageSourceAlias } from "./vite.aliases";

export default defineConfig({
  plugins: [packageSourceAlias()],
  base: "./",
  build: {
    outDir: "dist",
  },
});
