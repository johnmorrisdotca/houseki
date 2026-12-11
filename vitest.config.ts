import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // The engine tests play whole campaigns.
    testTimeout: 60000,
    include: ["test/**/*.test.mjs", "src/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["dist/**/*.js"],
      exclude: ["**/*.data.js"],
      reporter: ["text", "html", "json-summary"],
      thresholds: { lines: 89, branches: 85, functions: 97, statements: 90 },
    },
  },
});
