// The demo's own tests: a real browser, real input. `pnpm test:demo` builds the demo and runs them.
import { defineConfig, devices } from "@playwright/test";

import { ORIGIN } from "./e2e/demo.mjs";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const small = { viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true };
// Playing whole campaigns is Chromium's job, at the two widths; every browser and width looks at the page itself.
const page = ["smoke.demo.mjs", "help.demo.mjs"];

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.mjs",
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  timeout: 90000,
  use: { baseURL: ORIGIN, reducedMotion: "reduce", locale: "en-US" },
  expect: { toHaveScreenshot: { pathTemplate: "{testDir}/snapshots/{arg}{ext}" } },
  projects: [
    { name: "chromium-phone", testIgnore: "**/quality.demo.mjs", use: { ...devices["Desktop Chrome"], ...phone } },
    // A small Android: the narrowest width the page is made for.
    { name: "chromium-phone-small", testMatch: page, use: { ...devices["Desktop Chrome"], ...small } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    {
      name: "webkit-phone",
      testMatch: page,
      use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true },
    },
    {
      name: "chromium-review",
      testMatch: "**/review/*.test.mjs",
      // Each review case visits several games or viewport sizes in one run.
      timeout: 300000,
      use: { ...devices["Desktop Chrome"], reducedMotion: "no-preference" },
    },
  ],
});
