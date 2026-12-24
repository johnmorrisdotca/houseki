// The embed page and the demo's "Put it in your page".
import { expect, test } from "@playwright/test";

import { embedFrame, GAMES, HEIGHTS } from "../demo/embed-code.js";
import { ORIGIN, open, start } from "./demo.mjs";

for (const game of GAMES) {
  test(`embed.html shows ${game} alone, in either language, inside the height the code asks for`, async ({ page }) => {
    const errors = await start(page);
    for (const lang of ["en", "ja"]) {
      await page.setViewportSize({ width: 480, height: HEIGHTS[game][480] });
      await page.goto(`${ORIGIN}/embed.html?game=${game}&lang=${lang}&keep=0`);
      await page.waitForURL(/embed=1/);
      await expect(page.locator(".game-screen")).toBeVisible();
      await expect(page.locator("#new")).toBeVisible();
      await expect(page.locator("header")).toBeHidden();
      await expect(page.locator(".card")).toBeHidden();
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      if (game === "stone-collapse") await expect(page.locator("#game")).toHaveValue("stone-collapse");
      const fits = await page.evaluate(() => ({
        bottom: document.querySelector(".layout").getBoundingClientRect().bottom,
        high: window.innerHeight,
        wide: document.documentElement.scrollWidth - window.innerWidth,
      }));
      expect(fits.bottom).toBeLessThanOrEqual(fits.high);
      expect(fits.wide).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
}

test("the panel writes the iframe for the game and size chosen, and follows the Game list", async ({ page }) => {
  const errors = await open(page, "tools.html");
  const panel = page.getByTestId("embed-panel");
  await expect(panel).toContainText(embedFrame({ game: "gem-swap" }));
  await page.locator("#game").selectOption("stone-collapse");
  await expect(panel).toContainText(embedFrame({ game: "stone-collapse" }));
  await panel.getByRole("button", { name: "Tsumiki", exact: true }).click();
  await panel.getByRole("button", { name: "320", exact: true }).click();
  await expect(panel).toContainText(embedFrame({ game: "tsumiki", size: 320 }));
  expect(errors).toEqual([]);
  // The preview takes no focus from the page around it.
  await expect(page.locator("#embed-panel iframe")).not.toBeFocused();
});
