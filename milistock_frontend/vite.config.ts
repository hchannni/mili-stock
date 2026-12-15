import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep the CRA-era variable names (REACT_APP_DONG10_BASEURL) so existing
  // .env files and deploy settings keep working without renaming.
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  preview: { port: 3000 },
  // CRA wrote to build/; keep it so the deploy step finds the files where it expects.
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
  },
});
