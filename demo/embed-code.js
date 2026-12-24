// The code that puts one of the games in another page: an iframe of the embed page.
export const GAMES = ["triplets", "chains", "gem-swap", "stone-collapse", "blocks", "tsumiki"];
export const SITE = "https://johnmorrisdotca.github.io/houseki/";
/** The height, in pixels, each game needs at each width of the iframe. */
export const HEIGHTS = {
  triplets: { 320: 950, 480: 985, 640: 955 },
  chains: { 320: 910, 480: 920, 640: 920 },
  "gem-swap": { 320: 790, 480: 775, 640: 745 },
  "stone-collapse": { 320: 810, 480: 800, 640: 765 },
  blocks: { 320: 1330, 480: 1290, 640: 1230 },
  tsumiki: { 320: 680, 480: 715, 640: 715 },
};

export function embedFrame({ game, lang = "en", size = 480, preview = false }) {
  const height = HEIGHTS[game][size] ?? HEIGHTS[game][480];
  const address = `${preview ? "" : SITE}embed.html?game=${game}&lang=${lang}${preview ? "&keep=0" : ""}`;
  return `<iframe src="${address}" title="Houseki" width="${size}" height="${height}" loading="lazy" style="border: 0; max-width: 100%"></iframe>`;
}
