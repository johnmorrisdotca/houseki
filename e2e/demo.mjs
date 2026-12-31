// What every demo test starts from: the built demo in `site/`, served to the page without a port, and a listener for
// whatever the page complains of.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};

const port = Number(process.env.HOUSEKI_TEST_PORT ?? 8576);
if (!Number.isInteger(port) || port < 8575 || port > 8599) {
  throw new Error("HOUSEKI_TEST_PORT must be in Houseki's port block (8575–8599)");
}
export const ORIGIN = `http://houseki.test:${port}/houseki`;

/** Serve `site/` to a page at the configured test URL. */
export async function serve(page) {
  if (!existsSync(join(site, "index.html")))
    throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:demo` does)");
  await page.route("https://johnmorrisdotca.github.io/kazoku-ui/cards/**", (route) =>
    route.fulfill({ body: '<svg xmlns="http://www.w3.org/2000/svg" />', contentType: "image/svg+xml" }),
  );
  await page.route(`${new URL(ORIGIN).origin}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    if (!pathname.startsWith("/houseki/")) return route.fulfill({ status: 404, body: "" });
    const relative = pathname.slice("/houseki".length);
    const file = join(site, relative.endsWith("/") ? `${relative}index.html` : relative);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
    });
  });
}

/** Collect anything the page complains of: a script error, a console error, a request that failed, a missing file. */
function listen(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("requestfailed", (request) => {
    // The preview in "Put it in your page" drops what it was still asking for when it is replaced.
    if (request.frame() === page.mainFrame()) errors.push(`Failed resource: ${request.url()}`);
  });
  page.on("response", (response) => {
    if (
      response.status() >= 400 &&
      ["script", "stylesheet", "document", "font", "image"].includes(response.request().resourceType())
    )
      errors.push(`HTTP ${response.status()}: ${response.url()}`);
  });
  return errors;
}

/** Serve the demo to the page and start listening; returns the list of what the page complains of. Go to a page with `page.goto(`${ORIGIN}/chains.html`)`. */
export async function start(page) {
  const errors = listen(page);
  await serve(page);
  return errors;
}

/** Open one of the demo's pages and wait until the family's header has spoken; returns what the page complains of. */
export async function open(page, file = "index.html") {
  const errors = await start(page);
  await page.goto(`${ORIGIN}/${file}`);
  await page.waitForSelector(file === "api.html" ? "main h1" : "header h1");
  return errors;
}

/** Choose the page's language in the header's chooser. */
export async function setLanguage(page, lang) {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`header kazoku-language-picker button[data-v="${lang}"]`).click();
}

/** Open the header's Menu, which holds the cloths and the Help switch. A click before the page's script is ready is lost, so it is made again until the Menu says it is open. */
export async function openMenu(page) {
  const opener = page.locator("header kazoku-menu.fam-menu button.opener");
  for (let tries = 0; tries < 20; tries += 1) {
    if ((await opener.getAttribute("aria-expanded")) === "true") return;
    await opener.click();
    await page.waitForTimeout(50 * tries);
  }
  throw new Error("The Menu did not open");
}

/** Page links move into the Menu on phones. */
export async function pageLinks(page) {
  const links = page.locator("header nav > a");
  if (await links.first().isVisible()) return links;
  const menuLinks = page.locator("header kazoku-menu.fam-menu .fam-menu-pages > a");
  if (!(await menuLinks.first().isVisible())) await openMenu(page);
  return menuLinks;
}
