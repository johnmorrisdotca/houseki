import { words } from "./family-appearance.js";
import { saySettings } from "./option-words.js";

let lastLanguage = "";
export function preferredLanguage(fallback = "en") {
  const asked = new URLSearchParams(location.search).get("lang");
  if (["en", "ja"].includes(asked)) return asked;
  try {
    const kept = localStorage.getItem("houseki.page.lang");
    if (["en", "ja"].includes(kept)) return kept;
  } catch {
    /* Optional preferences. */
  }
  return fallback === "ja" ? "ja" : "en";
}
export function refreshAppearanceLanguage(lang) {
  document
    .querySelector('[data-say="pageDocs"]')
    ?.setAttribute("href", lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
  const t = words[lang] ?? words.en;
  const group = document.querySelector(".cloth");
  group?.setAttribute("aria-label", t.cloth);
  for (const button of document.querySelectorAll("button[data-cloth]")) {
    button.setAttribute("aria-label", t[`cloth_${button.dataset.cloth}`]);
    button.title = t[`cloth_${button.dataset.cloth}`];
  }
  const label = document.querySelector("[data-piece-label]");
  if (label) label.textContent = lang === "ja" ? "石の見た目" : "Piece appearance";
  const select = document.getElementById("pieces");
  if (select) {
    const labels =
      lang === "ja" ? ["光沢のある石", "つや消しの石", "平らな宝石"] : ["Glossy stones", "Matte stones", "Flat gems"];
    [...select.options].forEach((option, index) => {
      option.textContent = labels[index];
    });
  }
  saySettings(lang);
  if (lastLanguage !== lang) {
    lastLanguage = lang;
    try {
      localStorage.setItem("houseki.page.lang", lang);
    } catch {
      /* Optional preferences. */
    }
  }
}
const select = document.getElementById("pieces");
let pieces = "glossy";
try {
  const kept = localStorage.getItem("johnmorrisdotca.pieces");
  if (["glossy", "matte", "flat"].includes(kept)) pieces = kept;
} catch {
  /* Optional preferences. */
}
document.documentElement.dataset.pieces = pieces;
if (select) {
  select.value = pieces;
  select.addEventListener("change", () => {
    document.documentElement.dataset.pieces = select.value;
    try {
      localStorage.setItem("johnmorrisdotca.pieces", select.value);
    } catch {
      /* Optional preferences. */
    }
  });
}
