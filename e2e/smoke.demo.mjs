import { expect, test } from "@playwright/test";

import { ORIGIN, open, pageLinks, setLanguage, start } from "./demo.mjs";

const PAGES = [
  { file: "index.html", title: "Houseki 宝石 — Match-3 gem puzzles", current: "Falling Triplets", play: "#well" },
  {
    file: "chains.html",
    title: "Houseki 宝石 — Match-3 gem puzzles · Colour Chains",
    current: "Colour Chains",
    play: "#well",
  },
  {
    file: "tools.html",
    title: "Houseki 宝石 — Match-3 gem puzzles · Gem Swap and Stone Collapse",
    current: "Gem Swap & Stone Collapse",
    play: "#grid",
  },
  {
    file: "blocks.html",
    title: "Houseki 宝石 — Match-3 gem puzzles · Magnetic Blocks",
    current: "Magnetic Blocks",
    play: "#well",
  },
  {
    file: "tsumiki.html",
    title: "Houseki 宝石 — Match-3 gem puzzles · Tsumiki",
    current: "Tsumiki",
    play: "#grid",
  },
];

for (const { file, title, current, play } of PAGES) {
  test(`${file} opens with no complaint, under the family's header and footer, with its game drawn`, async ({
    page,
  }) => {
    const errors = await open(page, file);
    await expect(page).toHaveTitle(title);
    // The shared head: a description, an icon, the viewport, Open Graph.
    expect(((await page.locator('meta[name="description"]').getAttribute("content")) ?? "").length).toBeGreaterThan(60);
    await expect(page.locator('link[rel="icon"]')).toHaveCount(1);
    await expect(page.locator('meta[name="viewport"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    // The header: the name with its kana, the language chooser, the cloth patches, the Help switch, GitHub and npm.
    await expect(page.locator("header h1")).toContainText("Houseki");
    await expect(page.locator("header h1 [lang=ja]")).toHaveText("宝石");
    await expect(page.locator("header kazoku-language-picker button.opener")).toHaveCount(1);
    await expect(page.locator("header [data-cloth]")).toHaveCount(5);
    await expect(page.locator("header [data-help-switch]")).toHaveCount(1);
    await expect(
      page.locator('header a[href$="/npm" i], header a[href*="npmjs.com/package/@johnmorrisdotca/houseki"]'),
    ).toHaveCount(1);
    await expect(page.locator('header a[href="https://github.com/johnmorrisdotca/houseki"]')).toHaveCount(1);
    await expect((await pageLinks(page)).and(page.locator('a[href="api.html"]'))).toHaveCount(1);
    // The footer names the whole family, each by its demo, this one marked.
    const family = page.locator("footer .fam-kinds li a");
    expect(await family.count()).toBeGreaterThanOrEqual(33);
    await expect(page.locator('footer .fam-kinds li a[aria-current="page"]')).toHaveText("Houseki");
    await expect(page.locator('footer .fam-kinds li a[href="https://johnmorrisdotca.github.io/karakuri/"]')).toHaveText(
      "Karakuri",
    );
    // The page chooser marks the page being read.
    await expect(page.locator('.pages a[aria-current="page"]')).toHaveText(current);
    await expect(page.locator(play)).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("the front page links to six games and opens the embed panel from its old address", async ({ page }) => {
  const errors = await open(page, "index.html#embed-panel");
  const tabs = page.locator("[data-family-tabs] [role=tab]");
  await expect(tabs.and(page.locator('[href="#use"]'))).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#embed-panel")).toBeVisible();
  await tabs.and(page.locator('[href="#how"]')).click();
  const guides = page.locator("#how .fam-facts");
  await expect(guides.locator("dt a")).toHaveCount(6);
  await expect(guides.locator("dd")).toHaveText(Array(6).fill(/\S/));
  await setLanguage(page, "ja");
  await expect(guides.locator("dd")).toHaveText(Array(6).fill(/[ぁ-ん]/));
  await tabs.and(page.locator('[href="#play"]')).click();
  await expect(page.locator("#well")).toBeVisible();
  expect(errors).toEqual([]);
});

test("the language chooser speaks Japanese in the header, the footer and the page, and the choice survives a reload", async ({
  page,
}) => {
  const errors = await open(page, "chains.html");
  await setLanguage(page, "ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator('header .intro [data-say="pitch"]')).toContainText("宝石と石のパズル");
  await expect(page.locator("footer .fam-one a")).toHaveText(/^\d+のオープンソースパッケージ$/);
  await expect(page.locator("#unreviewed")).toBeVisible();
  await expect(page.locator('.game-screen h2[data-i="title"]')).toHaveText("色の連鎖");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await setLanguage(page, "en");
  await expect(page.locator('.game-screen h2[data-i="title"]')).toHaveText("Colour Chains");
  await expect(page.locator("#unreviewed")).toBeHidden();
  expect(errors).toEqual([]);
});

for (const file of ["index.html", "chains.html", "tools.html", "blocks.html", "tsumiki.html", "api.html"]) {
  test(`${file} does not scroll sideways at the width it is made for`, async ({ page }) => {
    await open(page, file);
    const { over, wide } = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      // What reaches past the right edge, so that a failure names the thing and not only the number of pixels.
      const reach = (el) =>
        Math.max(el.getBoundingClientRect().right, el.getBoundingClientRect().left + el.scrollWidth);
      const wide = [...document.querySelectorAll("html, body *")]
        .filter((el) => reach(el) > width + 0.5)
        .slice(0, 8)
        .map(
          (el) =>
            `${el.tagName.toLowerCase()}.${el.className} reach=${reach(el).toFixed(1)} "${(el.textContent ?? "").trim().slice(0, 30)}"`,
        );
      return { over: document.documentElement.scrollWidth - width, wide };
    });
    expect(over, wide.join("; ")).toBeLessThanOrEqual(0);
  });
}

test("dark mode follows the device: the page's background and ink change, and nothing goes unreadable", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await open(page, "index.html");
  const light = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.emulateMedia({ colorScheme: "dark" });
  const dark = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(dark).not.toBe(light);
  const [r, g, b] = dark.match(/\d+/g).map(Number);
  expect((r + g + b) / 3).toBeLessThan(90);
});

test("the API reference lists every entry point, in the family's header and footer", async ({ page }) => {
  const errors = await open(page, "api.html");
  await expect(page).toHaveTitle(/Houseki/);
  for (const entry of [
    "falling-triplets",
    "colour-chains",
    "stone-collapse",
    "gem-swap",
    "nature",
    "magnetic-blocks",
  ]) {
    await expect(page.locator("main").getByText(`@johnmorrisdotca/houseki/${entry}`).first()).toBeVisible();
  }
  expect(await page.locator("article").count()).toBeGreaterThan(100);
  await page.locator("#falling-triplets-createGame h3 a").click();
  await expect(page.locator("main pre").first()).toContainText("@johnmorrisdotca/houseki/falling-triplets");
  await expect(page.locator('footer .fam-kinds li a[aria-current="page"]')).toHaveText("Houseki");
  expect(errors).toEqual([]);
});

test("a page that does not exist is not served", async ({ page }) => {
  await start(page);
  const response = await page.goto(`${ORIGIN}/nothing-here.html`);
  expect(response?.status()).toBe(404);
});
