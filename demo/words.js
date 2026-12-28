import { words as chains } from "./chains-words.js";
import { words as triplets } from "./demo-words.js";
import { text as tools } from "./tools-words.js";

// The words the family's header and footer say on each page of the demo, in both languages. A page's script
// hands its page's table to `familyLanguage`, and scripts/site.mjs builds the pages from the same table.
export const PAGES = {
  triplets: {
    file: "index.html",
    link: { en: "Falling Triplets", ja: "三つの宝石" },
    title: "Houseki 宝石 — Match-3 gem puzzles",
    description:
      "Play Houseki's Falling Triplets: cycle a falling vertical triplet of gems and line up three, in relaxed, arcade and daily modes, with graded challenges and lessons, in English and Japanese. Free and open source, for a phone or a desk.",
    foot: {
      en: "Falling Triplets · relaxed planning · arcade timing · daily and witnessed challenges",
      ja: "三つの宝石 · じっくり考える · 時間で落ちる · 毎日のチャレンジ",
    },
    status: { en: "100 graded challenges · three interactive lessons.", ja: "100のチャレンジ · 3つのレッスン。" },
  },
  chains: {
    file: "chains.html",
    link: { en: "Colour Chains", ja: "色の連鎖" },
    title: "Houseki 宝石 — Match-3 gem puzzles · Colour Chains",
    description:
      "Play Colour Chains, a falling-pairs gem game: rotate the pair, connect four of one colour and set off cascading chains, with optional magnetic stones and weather. Graded challenges, in English and Japanese, free and open source.",
    foot: {
      en: "Colour Chains · Shizen and Arashi campaigns · relaxed, arcade and daily play",
      ja: "色の連鎖 · 自然と嵐のキャンペーン · じっくり考える・時間で落ちる・毎日のチャレンジ",
    },
    status: {
      en: "306 graded challenges · Colour Chains, Shizen and Arashi.",
      ja: "306のチャレンジ · 色の連鎖・自然・嵐。",
    },
  },
  tools: {
    file: "tools.html",
    link: { en: "Gem Swap & Stone Collapse", ja: "ジェムスワップ・ストーンコラプス" },
    title: "Houseki 宝石 — Match-3 gem puzzles · Gem Swap and Stone Collapse",
    description:
      "Play Gem Swap and Stone Collapse on full boards with stored tools: swap neighbours to make specials, or select connected stones and plan the order they leave. Graded challenges, in English and Japanese, free and open source.",
    foot: {
      en: "Gem Swap and Stone Collapse · full boards, stored tools and careful choices",
      ja: "ジェムスワップとストーンコラプス · 盤面いっぱいの石と、便利な道具",
    },
    status: {
      en: "150 graded challenges · Gem Swap and Stone Collapse.",
      ja: "150のチャレンジ · ジェムスワップ・ストーンコラプス。",
    },
  },
  blocks: {
    file: "blocks.html",
    link: { en: "Magnetic Blocks", ja: "磁石ブロック" },
    title: "Houseki 宝石 — Match-3 gem puzzles · Magnetic Blocks",
    description:
      "Play Magnetic Blocks, a falling-blocks game with bonded 2×2 squares, a floor that turns magnetic on a schedule, a one-use Floor Switch and magnetic impact drops. In English and Japanese, free and open source.",
    foot: {
      en: "Magnetic Blocks · relaxed planning · arcade timing · Calm and Pull floor rules",
      ja: "磁石ブロック · じっくり考える · 時間で落ちる · 「穏やか」と「引き寄せ」の床",
    },
    status: { en: "128 graded challenges · five difficulty groups.", ja: "128のチャレンジ · 5つの難易度グループ。" },
  },
  tsumiki: {
    file: "tsumiki.html",
    link: { en: "Tsumiki", ja: "積み木" },
    title: "Houseki 宝石 — Match-3 gem puzzles · Tsumiki",
    description:
      "Play Tsumiki: three shapes in a tray, laid on an eight by eight board, every full row and column clearing, with a daily, graded levels and lessons. In English and Japanese, free and open source.",
    foot: {
      en: "Tsumiki · three shapes in a tray · full rows and columns clear · no clock",
      ja: "積み木 · トレーの3つの形 · そろった行と列が消える · 時間制限なし",
    },
    status: { en: "64 graded challenges · three lessons.", ja: "64のチャレンジ · 3つのレッスン。" },
  },
};

export const GAMES = {
  triplets: PAGES.triplets.link,
  chains: PAGES.chains.link,
  "gem-swap": { en: "Gem Swap", ja: "ジェムスワップ" },
  "stone-collapse": { en: "Stone Collapse", ja: "ストーンコラプス" },
  blocks: PAGES.blocks.link,
  tsumiki: PAGES.tsumiki.link,
};

export const blockHelp = {
  en: "Rotate the 2×2 block. Calm keeps bonded gems together; Pull separates them into columns.",
  ja: "2×2ブロックを回転します。「穏やか」では宝石がつながったまま落ち、「引き寄せ」では列ごとに分かれて落ちます。",
};
export const tsumikiHelp = {
  en: "Choose a shape in the tray, then the square for its top left. A full row or column clears.",
  ja: "トレーの形を選び、形の左上が入るマスを押します。行か列がそろうと消えます。",
};
const blockGoal = {
  en: "Connect four or more gems of the same colour side by side or vertically to clear them.",
  ja: "同じ色の宝石を縦か横に4つ以上つなげると消えます。",
};

const SHARED = {
  en: {
    pitch: "Gem and stone puzzle games with careful rules, for a phone or a desk.",
    name: "Houseki (宝石) is Japanese for a gem or precious stone.",
    nameLink: "The name",
    pageDocs: "Docs",
    pageApi: "API",
    games: "Game",
  },
  ja: {
    pitch: "ルールをていねいに作った、宝石と石のパズル。スマホでもパソコンでも。",
    name: "宝石（ほうせき）は、宝石や貴石を意味する日本語です。",
    nameLink: "名前について",
    pageDocs: "ドキュメント",
    pageApi: "API",
    games: "ゲーム",
  },
};

/** The table `familyLanguage` takes for a page: the words every page shares, the page's own foot and status, and a name for each game page. */
export function pageWords(page) {
  const words = {};
  for (const lang of ["en", "ja"]) {
    words[lang] = { ...SHARED[lang], foot: PAGES[page].foot[lang], status: PAGES[page].status[lang] };
    for (const [key, one] of Object.entries(PAGES)) words[lang][`page_${key}`] = one.link[lang];
    if (page !== "triplets") continue;
    for (const [game, name] of Object.entries(GAMES)) words[lang][`game_${game}`] = name[lang];
    words[lang].how_triplets = triplets[lang].help;
    words[lang].how_chains = chains[lang].help;
    words[lang]["how_gem-swap"] = tools[lang].swap;
    words[lang]["how_stone-collapse"] = tools[lang].collapse;
    words[lang].how_blocks = `${blockHelp[lang]} ${blockGoal[lang]}`;
    words[lang].how_tsumiki = tsumikiHelp[lang];
  }
  return words;
}
