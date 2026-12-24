// Builds the static demo for GitHub Pages into ./site: each page of the demo, made from its markup in demo/ and the
// family's shared head, header, footer and language chooser, with the family's stylesheet, Houseki's own, the page's
// script and the compiled library beside it, and the API reference made from the source.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_SCRIPT,
  FAMILY_WORDS,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { PAGES } from "../demo/words.js";
import { API_CSS, apiOf, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "houseki";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='66' font-size='46' text-anchor='middle' fill='%23f3efe4'%3E%E5%AE%9D%E7%9F%B3%3C/text%3E%3C/svg%3E";

/** What the family's card shows, for a reader who cannot see it (the README's top picture says the same). */
const ALT = "Houseki: a Gem Swap board of round gems in five colours, each marked with its own shape.";
const HEAD_THUMBNAIL = thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT });

/** The row of links to the demo's pages, the page being read marked as the current one. */
const pages = (
  current,
) => `<div class="pages fam-row" data-help-en="Choose a game. Each has its own page, settings and saved progress on this device." data-help-ja="ゲームを選びます。ゲームごとにページと設定があり、進み具合はこの端末に残ります。">
    <span class="fam-label" data-say="games"></span>
    <nav class="fam-actions" aria-label="Games">${Object.entries(PAGES)
      .map(
        ([key, page]) =>
          `<a class="fam-button" href="${page.file}" data-say="page_${key}"${key === current ? ` aria-current="page"` : ""}></a>`,
      )
      .join("")}</nav>
  </div>`;

const DESCRIPTION = {
  en: "Gem and stone puzzle games with careful rules, for a phone or a desk.",
  ja: "ルールをていねいに作った、宝石と石のパズル。スマホでもパソコンでも。",
};
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (what) =>
  pageHeaderHtml({
    en: { name: "Houseki 宝石", what: what.en, description: DESCRIPTION.en },
    ja: { name: "宝石 Houseki", what: what.ja, description: DESCRIPTION.ja },
  });
const LICENCE = "https://github.com/johnmorrisdotca/houseki/blob/main/LICENSE";
const CREDITS = pageCreditsHtml(
  {
    en: ["The rules, boards, gems and sounds are the Houseki package's own (MIT)."],
    ja: ["ルール、盤面、石の絵、効果音は、Houseki パッケージ（MIT）のものです。"],
  },
  { href: LICENCE },
);
const EMBED_CREDITS = pageCreditsHtml(
  { en: ["A game from the Houseki package (MIT)."], ja: ["Houseki パッケージ（MIT）のゲームです。"] },
  { href: "https://johnmorrisdotca.github.io/houseki/", embed: true },
);
function withAppearance(html) {
  const field =
    '<label class="field"><span data-piece-label>Piece appearance</span><select id="pieces"><option value="glossy">Glossy stones</option><option value="matte">Matte stones</option><option value="flat">Flat gems</option></select></label>';
  return html
    .replace("</head>", '<link rel="stylesheet" href="appearance.css"></head>')
    .replace(/(<label[^>]*>[\s\S]*?<select id="colours"[\s\S]*?<\/select><\/label>)/, `$1${field}`);
}
function render(key) {
  const page = PAGES[key];
  const html = readFileSync(`demo/${page.file}`, "utf8");
  return withAppearance(
    html
      .replace("<!--frame:header-->", () => headerOf(page.link))
      .replace("<!--frame:credits-->", () => `${CREDITS}\n  <div class="embed-credit">${EMBED_CREDITS}</div>`)
      .replace(
        "<!--family:head-->",
        `<script src="embed-mode.js"></script>\n  ${familyHead({ id, title: page.title, description: page.description })}\n  ${HEAD_THUMBNAIL}\n  <link rel="icon" href="${ICON}">`,
      )
      .replace(
        "<!--family:header-->",
        `${familyHeader({
          id,
          links: [
            { href: "docs/index.html", say: "pageDocs" },
            { href: "api.html", say: "pageApi" },
          ],
        })}\n  <p class="fam-fine" data-say="status"></p>`,
      )
      .replace("<!--family:pages-->", pages(key))
      .replace("<!--family:unreviewed-->", familyUnreviewed({ id }))
      .replace("<!--family:footer-->", familyFooter({ id }))
      .replace(
        /<!--family:scripts ([\w.-]+)-->/,
        (_, script) =>
          `<script>${FAMILY_SCRIPT}</script>\n<script type="module" src="kazoku-parts.js"></script>\n<script type="module" src="${script}"></script>\n<script type="module" src="page-frame.js"></script>`,
      ),
  );
}

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
// The family's stylesheet, with Houseki's darker light-theme text, which the documentation carries too.
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}

${readFileSync("demo/family-page.css", "utf8").trimEnd()}

@media (prefers-color-scheme: light) { :root:not([data-theme="dark"]) { --muted: #656962; } }
:root[data-theme="light"] { --muted: #656962; }
`,
);
cpSync("dist", "site/dist", { recursive: true });
writeFileSync("site/family-appearance.js", `export const words=${JSON.stringify(FAMILY_WORDS)};`);
for (const key of Object.keys(PAGES)) writeFileSync(`site/${PAGES[key].file}`, render(key));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.json", JSON.stringify(apiOf(), null, 2));
writeFileSync(
  "site/api.html",
  apiPage({
    id,
    name: "Houseki",
    icon: ICON,
    header: headerOf({ en: "API reference", ja: "API リファレンス（英語）" }),
    credits: CREDITS,
  }),
);
writeFileSync(
  "site/embed.html",
  readFileSync("demo/embed.html", "utf8").replace("<!--frame:credits-->", () => EMBED_CREDITS),
);
const bundle = (options) =>
  build({ bundle: true, format: "esm", target: "es2022", legalComments: "none", logLevel: "warning", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";', resolveDir: "." },
  outfile: "site/page-frame.js",
});
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js" });
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");
