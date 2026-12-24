// The Help switch in the family header's Menu.
import { expect, test } from "@playwright/test";

import { open, openMenu, setLanguage } from "./demo.mjs";

// Off, the page is as it was; on, every option row says in one line what it does, in the page's language, and every control in it has hover words.
for (const file of ["index.html", "chains.html", "tools.html", "blocks.html", "tsumiki.html"]) {
  test(`${file}: Help is off at first, and on it shows a line under each option row, in either language, without resizing the play area`, async ({
    page,
  }) => {
    const errors = await open(page, file);
    const lines = page.locator(".fam-help");
    const rows = page.locator("[data-help-en]");
    expect(await rows.count()).toBeGreaterThan(2);
    await expect(page.locator("[data-help-switch]")).toHaveAttribute("aria-pressed", "false");
    await expect(lines.first()).toBeHidden();
    const surface = page.locator(".game-screen").first();
    const before = await surface.boundingBox();
    await openMenu(page);
    await page.locator("[data-help-switch]").click();
    await expect(page.locator("html")).toHaveAttribute("data-help", "on");
    for (const row of await rows.all()) {
      if (await row.isVisible()) {
        const shown = await row.evaluate((el) => {
          const line =
            el.classList.contains("fam-seg") || el.hasAttribute("data-help-after")
              ? el.nextElementSibling
              : el.querySelector(":scope > .fam-help");
          if (line === null) return false;
          return (
            line.classList.contains("fam-help") &&
            window.getComputedStyle(line).display !== "none" &&
            line.textContent.length > 10
          );
        });
        expect(shown).toBe(true);
      }
      expect(((await row.getAttribute("data-help-en")) ?? "").length).toBeGreaterThan(10);
      expect(((await row.getAttribute("data-help-ja")) ?? "").length).toBeGreaterThan(4);
    }
    const after = await surface.boundingBox();
    // The play area keeps its width (to a fraction of a pixel); the lines sit in the settings beside or above it.
    expect(Math.abs(after.width - before.width)).toBeLessThan(0.5);
    const english = await lines.first().textContent();
    await setLanguage(page, "ja");
    await expect(lines.first()).not.toHaveText(english);
    await page.reload();
    await expect(page.locator("[data-help-switch]")).toHaveAttribute("aria-pressed", "true");
    await openMenu(page);
    await page.locator("[data-help-switch]").click();
    await expect(lines.first()).toBeHidden();
    expect(errors).toEqual([]);
  });
}
