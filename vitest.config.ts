import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // The engine tests play whole campaigns.
    testTimeout: 60000,
    include: ["test/**/*.test.mjs", "src/**/*.test.js"],
    coverage: {
      provider: "v8",
      // Measure the published JavaScript the unit tests import, apart from generated level tables.
      include: ["dist/**/*.js"],
      exclude: ["**/*.data.js"],
      reporter: ["text", "html", "json-summary"],
      thresholds: { lines: 90, branches: 86, functions: 97, statements: 91 },
    },
  },
});
