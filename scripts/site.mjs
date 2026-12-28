// Builds the static demo for GitHub Pages into ./site: each page of the demo, made from its markup in demo/ and the
// family's shared head, header, footer and language chooser, with the family's stylesheet, Houseki's own, the page's
// script and the compiled library beside it, and the API reference made from the source.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_SCRIPT,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { GAMES, PAGES } from "../demo/words.js";
import { apiOf, iconLink } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "houseki";
const { credits, icon } = JSON.parse(readFileSync("docs/site.json", "utf8"));
const cards = process.env.FAMILY_CARDS;
const links = [
  { href: "docs/index.html", say: "pageDocs" },
  { href: "api.html", say: "pageApi" },
];

/** What the family's card shows, for a reader who cannot see it (the README's top picture says the same). */
const ALT = "Houseki: a Gem Swap board of round gems in five colours, each marked with its own shape.";
const HEAD_THUMBNAIL = thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT });

/** The row of links to the demo's pages, the page being read marked as the current one. */
const pages = (
  current,
) => `<div class="pages fam-row" data-help-en="Choose a game. Each has its own page, settings and saved progress on this device." data-help-ja="ゲームを選びます。ゲームごとにページと設定があり、進み具合はこの端末に残ります。">
    <span class="fam-label" data-say="games"></span>
    <nav class="fam-seg" data-say-label="games">${Object.entries(PAGES)
      .map(
        ([key, page]) =>
          `<a href="${page.file}" data-say="page_${key}"${key === current ? ` aria-current="page"` : ""}></a>`,
      )
      .join("")}</nav>
  </div>`;

const how = Object.keys(GAMES)
  .map((game) => {
    const href = PAGES[game]?.file ?? `tools.html?game=${game}`;
    return `<div><dt><a href="${href}" data-say="game_${game}"></a></dt><dd data-say="how_${game}"></dd></div>`;
  })
  .join("\n");

const EMBED_CREDITS = pageCreditsHtml(
  { en: ["A game from the Houseki package (MIT)."], ja: ["Houseki パッケージ（MIT）のゲームです。"] },
  { href: "https://johnmorrisdotca.github.io/houseki/", embed: true },
);
function withAppearance(html) {
  const field =
    '<label class="fam-row"><span data-piece-label>Piece appearance</span><select class="fam-field" id="pieces"><option value="glossy">Glossy stones</option><option value="matte">Matte stones</option><option value="flat">Flat gems</option></select></label>';
  return html
    .replace("</head>", '<link rel="stylesheet" href="appearance.css"></head>')
    .replace(/(<label[^>]*>[\s\S]*?<select class="fam-field" id="colours"[\s\S]*?<\/select><\/label>)/, `$1${field}`);
}
function render(key) {
  const page = PAGES[key];
  const html = readFileSync(`demo/${page.file}`, "utf8");
  const rendered = withAppearance(
    html
      .replace("<!--frame:header-->", '<p class="fam-fine" data-say="status"></p>')
      .replace("<!--frame:credits-->", () => `<div class="embed-credit">${EMBED_CREDITS}</div>`)
      .replace("<!--game-rules-->", how)
      .replace(
        "<!--family:head-->",
        `<script src="embed-mode.js"></script>\n  ${familyHead({ id, title: page.title, description: page.description })}\n  ${HEAD_THUMBNAIL}\n  ${iconLink(icon)}`,
      )
      .replace("<!--family:header-->", familyHeader({ id, links }))
      .replace("<!--family:pages-->", pages(key))
      .replace("<!--family:unreviewed-->", familyUnreviewed({ id }))
      .replace(
        "<!--family:footer-->",
        familyFooter({ id, cards, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href }),
      )
      .replace(
        /<!--family:scripts ([\w.-]+)-->/,
        (_, script) =>
          `<script>${FAMILY_SCRIPT}</script>\n<script type="module" src="kazoku-parts.js"></script>\n<script type="module" src="${script}"></script>\n<script type="module" src="page-frame.js"></script>`,
      ),
  );
  return key === "triplets" ? withFamilyTabs(rendered, { id, cards, api: "api.html" }) : rendered;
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
for (const key of Object.keys(PAGES)) writeFileSync(`site/${PAGES[key].file}`, render(key));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.json", JSON.stringify(apiOf(), null, 2));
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
