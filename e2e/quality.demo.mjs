import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { ORIGIN, serve } from "./demo.mjs";

const games = [
  { name: "falling-triplets", file: "index.html", cell: "#well .active" },
  { name: "colour-chains", file: "chains.html", cell: "#well .active" },
  { name: "gem-swap", file: "tools.html", cell: "#grid .full-cell" },
  { name: "stone-collapse", file: "tools.html", cell: "#grid .full-cell" },
  { name: "magnetic-blocks", file: "blocks.html", cell: "#well .active" },
  { name: "tsumiki", file: "tsumiki.html", cell: "#grid [data-cell]" },
];

async function openGame(page, { name, file, cell }) {
  await serve(page);
  await page.goto(`${ORIGIN}/${file}?lang=en&cloth=green&help=off&seed=houseki-visual`);
  await expect(page.locator(cell).first()).toBeVisible();
  if (name === "stone-collapse") {
    await page.locator("#game").selectOption("stone-collapse");
    await page.locator("#new").click();
    await expect(page.locator("#title")).toHaveText("Stone Collapse");
  }
}

async function checkAccessibility(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    violations.map(({ id, nodes }) => ({
      id,
      count: nodes.length,
      examples: nodes.slice(0, 3).map(({ target, failureSummary }) => ({ target, failureSummary })),
    })),
  ).toEqual([]);
}

for (const game of games) {
  test(`${game.name} matches its board and controls screenshot`, async ({ page }) => {
    test.skip(process.platform !== "linux" || process.arch !== "x64", "The baselines use the CI browser and fonts");
    const time = new Date("2026-01-01T00:00:00Z");
    await page.clock.install({ time });
    await page.clock.pauseAt(new Date(time.getTime() + 60000));
    await openGame(page, game);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await expect(page.locator(".game-screen")).toHaveScreenshot(`${game.name}.png`, { animations: "disabled" });
  });

  test(`${game.name} passes the accessibility scan`, async ({ page }) => {
    await openGame(page, game);
    await checkAccessibility(page);
  });
}

for (const file of ["api.html", "docs/index.html", "docs/ja/index.html"]) {
  test(`${file} passes the accessibility scan`, async ({ page }) => {
    await serve(page);
    await page.goto(`${ORIGIN}/${file}`);
    await expect(page.locator("h1")).toBeVisible();
    await checkAccessibility(page);
  });
}
