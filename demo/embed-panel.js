// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the six games and the iframe that shows each.
// It starts from the game the page is showing and follows the Game list where a page has one.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { embedFrame, GAMES } from "./embed-code.js";
import { PAGES } from "./words.js";

const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose a game, then copy the code for your page.",
    credit: "Houseki is open source under the MIT licence.",
  },
  ja: {
    title: "自分のページに入れる",
    text: "ゲームを選んで、ページ用のコードをコピーできます。",
    credit: "Houseki は MIT ライセンスのオープンソースです。",
  },
};
const NAMES = {
  triplets: PAGES.triplets.link,
  chains: PAGES.chains.link,
  "gem-swap": { en: "Gem Swap", ja: "ジェムスワップ" },
  "stone-collapse": { en: "Stone Collapse", ja: "ストーンコラプス" },
  blocks: PAGES.blocks.link,
  tsumiki: PAGES.tsumiki.link,
};

const panel = document.getElementById("embed-panel");
const list = document.getElementById("game");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
let game = document.body.dataset.game;

function refresh() {
  const words = WORDS[lang()];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  panel.setAttribute("lang", lang());
  panel.items = GAMES.map((id) => ({ id, label: NAMES[id][lang()], words: `${NAMES[id].en} ${NAMES[id].ja}` }));
  panel.value = game;
  panel.openHref = `embed.html?game=${game}&lang=${lang()}`;
  panel.update();
}

panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason === "pick") game = detail.value;
  if (detail.reason === "pick" || detail.reason === "size") refresh();
});
panel.generate = ({ size, preview }) => embedFrame({ game, lang: lang(), size, preview });
panel.preview = () => undefined;
panel.credits = () => WORDS[lang()].credit;
if (list)
  list.addEventListener("change", () => {
    game = list.value;
    refresh();
  });
new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
refresh();
