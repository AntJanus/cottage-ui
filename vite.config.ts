/// <reference types="vitest" />
import { defineConfig } from "vite";
import { dirname, resolve } from "node:path";
import { createRequire } from "node:module";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import dts from "vite-plugin-dts";

// `typescript` is @typescript/typescript6, a shim that forwards to the real compiler in
// @typescript/old and ships no lib.*.d.ts files. vite-plugin-dts hands api-extractor the
// shim's folder, whose missing standard lib fails the rollup on `Omit`, so point it at
// the compiler behind the shim.
const requireFromProject = createRequire(import.meta.url);
const requireFromTypescript = createRequire(
  requireFromProject.resolve("typescript"),
);
const typescriptCompilerFolder = dirname(
  requireFromTypescript.resolve("@typescript/old/package.json"),
);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    dts({ rollupTypes: true, rollupOptions: { typescriptCompilerFolder } }),
  ],
  build: {
    // library entry and output settings
    lib: {
      entry: resolve(__dirname, "lib/main.ts"),
      name: "cottage-ui",
      fileName: "cottage-ui",
    },
    copyPublicDir: false,
    // bundler options
    // externalize react-related imports
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "react/jsx-runtime",
        },
      },
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./lib/test/setup.ts",
    css: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      include: ["lib/**/*.{ts,tsx}"],
      exclude: [
        "lib/**/*.test.{ts,tsx}",
        "lib/**/*.stories.{ts,tsx}",
        "lib/test/**",
        "lib/main.ts",
      ],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 85,
        statements: 90,
      },
    },
  },
});
