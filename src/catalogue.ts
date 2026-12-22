/** Every fixed challenge of every game as one list, tagged by kind and searchable in English and Japanese. */

import { arashiLevelManifest, levelManifest as chainLevels, shizenLevelManifest } from "./colour-chains/content.js";
import { levelManifest as tripletLevels } from "./falling-triplets/content.js";
import { GEM_SWAP_CAMPAIGN } from "./gem-swap/content.js";
import { levelManifest as magneticLevels } from "./magnetic-blocks/content.js";
import { levelManifest as stoneLevels } from "./stone-collapse/content.js";
import { tagRows } from "./tags.data.js";
import { levelManifest as tsumikiLevels } from "./tsumiki/content.js";

/** The id of one kind of challenge.
 *
 * @example
 * ```ts
 * import type { TagId } from "@johnmorrisdotca/houseki/catalogue";
 *
 * const tag: TagId = "chain-reaction";
 * console.log(tag);
 * ```
 */
export type TagId =
  | "puzzle"
  | "one-player"
  | "matching"
  | "match-three"
  | "falling-pieces"
  | "falling-triplets"
  | "colour-chains"
  | "stone-collapse"
  | "gem-swap"
  | "magnetic-blocks"
  | "tsumiki"
  | "shizen"
  | "arashi"
  | "gems"
  | "blocks"
  | "chain-reaction"
  | "no-timer"
  | "limited-moves"
  | "clear-all"
  | "marked-targets"
  | "score-goal"
  | "clear-lines"
  | "collect-goal"
  | "floor-switch"
  | "shaped-board"
  | "easy"
  | "medium"
  | "hard";

/** What a tag is called, how it is read and what else a person may type for it.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/houseki/catalogue";
 * import type { TagDefinition } from "@johnmorrisdotca/houseki/catalogue";
 *
 * const tag: TagDefinition = TAGS["chain-reaction"];
 * console.log(tag.en, tag.ja, tag.reading);
 * ```
 */
export interface TagDefinition {
  readonly en: string;
  readonly ja: string;
  readonly reading: string;
  readonly parent?: TagId;
  readonly search: { readonly en: readonly string[]; readonly ja: readonly string[] };
}

/** The campaign a challenge belongs to.
 *
 * @example
 * ```ts
 * import type { CampaignId } from "@johnmorrisdotca/houseki/catalogue";
 *
 * const campaign: CampaignId = "shizen";
 * console.log(campaign);
 * ```
 */
export type CampaignId =
  | "falling-triplets"
  | "colour-chains"
  | "stone-collapse"
  | "gem-swap"
  | "magnetic-blocks"
  | "shizen"
  | "arashi"
  | "tsumiki";

/** One challenge as the catalogue lists it. `campaign` and `id` or `number` are what its engine's level maker takes.
 *
 * @example
 * ```ts
 * import { CHALLENGE_CATALOGUE } from "@johnmorrisdotca/houseki/catalogue";
 * import type { CatalogueChallenge } from "@johnmorrisdotca/houseki/catalogue";
 *
 * const first: CatalogueChallenge = CHALLENGE_CATALOGUE[0]!;
 * console.log(first.campaign, first.number, first.tags);
 * ```
 */
export interface CatalogueChallenge {
  readonly campaign: CampaignId;
  readonly id: string;
  readonly number: number;
  readonly title: { readonly en: string; readonly ja: string };
  readonly difficultyMarks: number;
  readonly tags: readonly TagId[];
}

/** What to keep: a tag or a list of tags of which any one will do, and a campaign.
 *
 * @example
 * ```ts
 * import { findChallenges } from "@johnmorrisdotca/houseki/catalogue";
 * import type { ChallengeFilter } from "@johnmorrisdotca/houseki/catalogue";
 *
 * const filter: ChallengeFilter = { tag: ["easy", "medium"], campaign: "gem-swap" };
 * console.log(findChallenges("", filter).length);
 * ```
 */
export interface ChallengeFilter {
  readonly tag?: TagId | readonly TagId[];
  readonly campaign?: CampaignId;
}

/** The whole vocabulary of tags, by id.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/houseki/catalogue";
 *
 * console.log(TAGS["falling-pieces"].ja);
 * ```
 */
export const TAGS: Readonly<Record<TagId, TagDefinition>> = tagRows;

interface Source {
  readonly id: string;
  readonly number: number;
  readonly title: { readonly en: string; readonly ja: string };
  readonly goal?: { readonly type?: string; readonly kind?: string };
  readonly challenge?: { readonly goals: readonly { readonly kind: string }[] };
  readonly rawMetrics?: object;
  readonly metrics?: object;
  readonly mask?: unknown;
  readonly marks?: number;
  readonly difficultyMarks?: number;
}

const GOAL_TAGS: Readonly<Record<string, TagId>> = {
  empty: "clear-all",
  "clear-all": "clear-all",
  targets: "marked-targets",
  "clear-targets": "marked-targets",
  "clear-stones": "marked-targets",
  seals: "marked-targets",
  chain: "chain-reaction",
  "minimum-chain": "chain-reaction",
  score: "score-goal",
  lines: "clear-lines",
  collect: "collect-goal",
};

const CAMPAIGN_TAGS: Readonly<Record<CampaignId, readonly TagId[]>> = {
  "falling-triplets": ["falling-triplets", "falling-pieces", "gems", "limited-moves"],
  "colour-chains": ["colour-chains", "falling-pieces", "gems", "limited-moves", "no-timer"],
  "stone-collapse": ["stone-collapse", "gems", "limited-moves", "no-timer"],
  "gem-swap": ["gem-swap", "gems", "limited-moves", "no-timer"],
  "magnetic-blocks": ["magnetic-blocks", "falling-pieces", "gems", "blocks", "limited-moves", "no-timer"],
  shizen: ["shizen", "falling-pieces", "gems", "limited-moves", "no-timer"],
  arashi: ["arashi", "falling-pieces", "gems", "limited-moves", "no-timer"],
  tsumiki: ["tsumiki", "blocks", "no-timer"],
};

function tagsOf(campaign: CampaignId, level: Source): readonly TagId[] {
  const marks = level.difficultyMarks ?? level.marks ?? 1;
  const measured = (level.rawMetrics ?? level.metrics ?? {}) as {
    requiredChainDepth?: number;
    witnessFloorDecisions?: number;
  };
  const tags = new Set<TagId>([
    "one-player",
    ...CAMPAIGN_TAGS[campaign],
    marks <= 2 ? "easy" : marks === 3 ? "medium" : "hard",
  ]);
  const goals = level.challenge?.goals ?? (level.goal ? [level.goal] : []);
  for (const goal of goals) {
    const tag = GOAL_TAGS[("type" in goal ? goal.type : goal.kind) ?? ""];
    if (tag) tags.add(tag);
  }
  if ((measured.requiredChainDepth ?? 0) >= 2) tags.add("chain-reaction");
  if (measured.witnessFloorDecisions) tags.add("floor-switch");
  if (level.mask) tags.add("shaped-board");
  for (const tag of tags) {
    const parent = TAGS[tag].parent;
    if (parent) tags.add(parent);
  }
  return Object.freeze([...tags].sort());
}

const CAMPAIGNS: readonly (readonly [CampaignId, readonly Source[]])[] = [
  ["falling-triplets", tripletLevels],
  ["colour-chains", chainLevels],
  ["stone-collapse", stoneLevels],
  ["gem-swap", GEM_SWAP_CAMPAIGN],
  ["magnetic-blocks", magneticLevels],
  ["shizen", shizenLevelManifest],
  ["arashi", arashiLevelManifest],
  ["tsumiki", tsumikiLevels],
];

/** Every fixed challenge of every campaign, campaign by campaign in level order, with its tags and their parents.
 *
 * @example
 * ```ts
 * import { CHALLENGE_CATALOGUE } from "@johnmorrisdotca/houseki/catalogue";
 *
 * console.log(CHALLENGE_CATALOGUE.length);
 * ```
 */
export const CHALLENGE_CATALOGUE: readonly CatalogueChallenge[] = Object.freeze(
  CAMPAIGNS.flatMap(([campaign, levels]) =>
    levels.map((level) =>
      Object.freeze({
        campaign,
        id: level.id,
        number: level.number,
        title: level.title,
        difficultyMarks: level.difficultyMarks ?? level.marks ?? 1,
        tags: tagsOf(campaign, level),
      }),
    ),
  ),
);

const plain = (text: string): string =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[\s_-]+/g, " ")
    .trim();

const termsOf = new Map(
  (Object.keys(TAGS) as TagId[]).map((id) => {
    const { en, ja, reading, search } = TAGS[id];
    return [id, [id, en, ja, reading, ...search.en, ...search.ja].map(plain)] as const;
  }),
);

/** A short Latin word must be a whole word, a longer one may begin a word, and Japanese begins a term. */
const holds = (term: string, word: string): boolean => {
  if (!/^[a-z0-9]+$/.test(word)) return term.startsWith(word);
  return term.split(/[^a-z0-9]+/).some((part) => (word.length > 3 ? part.startsWith(word) : part === word));
};

function matcher(query: string): (entry: CatalogueChallenge) => boolean {
  const wanted = plain(query);
  if (!wanted) return () => true;
  const named = [...termsOf].filter(([, terms]) => terms.includes(wanted)).map(([id]) => id);
  const words = wanted.split(" ");
  return (entry) => {
    const title = [entry.id, entry.title.en, entry.title.ja].map(plain);
    if (title.includes(wanted)) return true;
    if (named.length > 0) return named.some((id) => entry.tags.includes(id));
    const terms = [...title, ...entry.tags.flatMap((tag) => termsOf.get(tag)!)];
    return words.every((word) => terms.some((term) => holds(term, word)));
  };
}

/** The challenges a text and a filter keep. The text is read against titles, ids and every name and search word of each
 * tag, in English and Japanese; a text that is exactly a tag's name or search word finds that kind. A title or id that
 * is exactly the text comes first, and the rest keep their catalogue order. No text keeps everything.
 *
 * @param query - What a person typed, in English or Japanese.
 * @param filter - A tag or tags, any of which will do, and a campaign.
 * @returns The matching challenges.
 * @example
 * ```ts
 * import { findChallenges } from "@johnmorrisdotca/houseki/catalogue";
 *
 * console.log(findChallenges("magnetic puzzle").length, findChallenges("連鎖", { campaign: "shizen" }).length);
 * ```
 */
export function findChallenges(query = "", filter: ChallengeFilter = {}): readonly CatalogueChallenge[] {
  const tags = filter.tag === undefined ? undefined : ([] as TagId[]).concat(filter.tag);
  const matches = matcher(query);
  const wanted = plain(query);
  const exact = (entry: CatalogueChallenge) =>
    [entry.id, entry.title.en, entry.title.ja].some((text) => plain(text) === wanted) ? 0 : 1;
  return CHALLENGE_CATALOGUE.filter(
    (entry) =>
      (filter.campaign === undefined || entry.campaign === filter.campaign) &&
      (tags === undefined || tags.some((tag) => entry.tags.includes(tag))) &&
      matches(entry),
  ).sort((a, b) => exact(a) - exact(b));
}

/** How many of the matching challenges carry each tag, counting a challenge once for each tag it has.
 *
 * @param query - As in `findChallenges`.
 * @param filter - As in `findChallenges`.
 * @returns The number of matches and a count for every tag among them.
 * @example
 * ```ts
 * import { challengeFacets } from "@johnmorrisdotca/houseki/catalogue";
 *
 * console.log(challengeFacets("easy").tags["gem-swap"]);
 * ```
 */
export function challengeFacets(
  query = "",
  filter: ChallengeFilter = {},
): { readonly total: number; readonly tags: Readonly<Partial<Record<TagId, number>>> } {
  const found = findChallenges(query, filter);
  const tags: Partial<Record<TagId, number>> = {};
  for (const entry of found) for (const tag of entry.tags) tags[tag] = (tags[tag] ?? 0) + 1;
  return { total: found.length, tags };
}
