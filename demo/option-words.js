// The settings panels in Japanese: the choices by the pull-down's id and the choice's value, and the names of gems. English is what the page's own HTML says.
const ja = {
  game: { "gem-swap": "ジェムスワップ", "stone-collapse": "ストーンコラプス" },
  campaign: { basic: "色の連鎖", shizen: "自然", arashi: "嵐" },
  mode: { relaxed: "リラックス", arcade: "アーケード", daily: "デイリー" },
  preset: {
    compact: "コンパクト",
    standard: "標準",
    narrow: "細め",
    wide: "横長",
    extraWide: "とても横長",
    tall: "縦長",
    deep: "とても縦長",
    large: "大きい",
    custom: "大きさを指定",
  },
  shape: { "": "長方形", heart: "ハート", star: "星", hexagon: "六角形" },
  colours: { 4: "4色", 5: "5色", 6: "6色" },
  material: { ivory: "アイボリー", slate: "スレート", wood: "木目" },
  weather: { "": "なし", rare: "少なめ", frequent: "多め" },
  schedule: {
    calm: "ずっと「穏やか」",
    magnetic: "ずっと「引き寄せ」",
    frequent: "切り替え多め",
    rare: "切り替え少なめ",
  },
};

const labels = {
  Games: "ゲーム",
  "Falling Triplets game": "三つの宝石のゲーム",
  "Colour Chains game": "色の連鎖のゲーム",
  "Full-board game": "盤面いっぱいのゲーム",
  "Tsumiki game": "積み木のゲーム",
  "Gem board": "宝石の盤面",
  "Magnetic Blocks game": "磁石ブロックのゲーム",
  "Magnetic Blocks board": "磁石ブロックの盤面",
  "Upcoming pieces": "次のブロック",
  Left: "左",
  Right: "右",
};
const colours = { red: "赤", blue: "青", green: "緑", gold: "金色", purple: "紫", teal: "青緑" };
const powers = { "row-beam": "横一列", "column-beam": "縦一列", bomb: "爆弾", "colour-burst": "同じ色" };

/** A gem's colour, or a special gem's power, in the page's language. */
export function gemWord(word, lang) {
  return lang === "ja" ? (colours[word] ?? powers[word] ?? word) : word;
}

/** Writes the settings panel in the page's language: each choice, with what follows its name (`· 8 × 13`, `· bonus`), the labels read aloud and the line that says a setting is waiting. */
export function saySettings(lang) {
  for (const [id, names] of Object.entries(ja)) {
    for (const option of document.getElementById(id)?.options ?? []) {
      if (option.dataset.authored || !(option.value in names)) continue;
      option.dataset.en ??= option.textContent;
      const [, ...rest] = option.dataset.en.split(" · ");
      option.textContent =
        lang === "ja"
          ? [names[option.value], ...rest.map((part) => (part === "bonus" ? "ボーナス" : part))].join(" · ")
          : option.dataset.en;
    }
  }
  for (const element of document.querySelectorAll("[aria-label]")) {
    const said = element.dataset.labelEn ?? element.getAttribute("aria-label");
    if (!(said in labels)) continue;
    element.dataset.labelEn = said;
    element.setAttribute("aria-label", lang === "ja" ? labels[said] : said);
  }
  const pending = document.getElementById("pending");
  if (pending)
    pending.textContent =
      lang === "ja"
        ? "設定が変わりました。「新しいゲーム」を選ぶと反映されます。"
        : "Settings changed. Select New game to apply.";
}
