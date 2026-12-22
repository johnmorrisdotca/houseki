import { describe, expect, it } from "vitest";

import { CHALLENGE_CATALOGUE, challengeFacets, findChallenges, TAGS } from "../dist/catalogue.js";

const ids = Object.keys(TAGS);
const campaigns = (found) => [...new Set(found.map((entry) => entry.campaign))];
const all = (found, tag) => found.length > 0 && found.every((entry) => entry.tags.includes(tag));

describe("the tag vocabulary", () => {
  it("names every tag in English and Japanese, with a kana reading and search words", () => {
    for (const id of ids) {
      const tag = TAGS[id];
      expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
      expect(tag.en, id).toMatch(/[A-Za-z]/);
      expect(tag.ja, id).toMatch(/[ぁ-んァ-ヶ一-龠]/);
      expect(tag.reading, id).toMatch(/^[ぁ-んー]+$/);
      expect(tag.search.en.length, id).toBeGreaterThan(0);
      expect(tag.search.ja.length, id).toBeGreaterThan(0);
    }
  });

  it("has parents that exist and never circle", () => {
    for (const id of ids) {
      const seen = new Set([id]);
      for (let parent = TAGS[id].parent; parent; parent = TAGS[parent].parent) {
        expect(ids).toContain(parent);
        expect(seen.has(parent), id).toBe(false);
        seen.add(parent);
      }
    }
  });
});

describe("the challenge catalogue", () => {
  it("lists all 748 challenges, each with known, sorted, unique tags and their parents", () => {
    expect(CHALLENGE_CATALOGUE).toHaveLength(748);
    for (const entry of CHALLENGE_CATALOGUE) {
      expect(entry.tags).toEqual([...new Set(entry.tags)].sort());
      for (const tag of entry.tags) {
        expect(ids).toContain(tag);
        const { parent } = TAGS[tag];
        if (parent) expect(entry.tags, `${entry.id} ${tag}`).toContain(parent);
      }
      expect(entry.tags.filter((tag) => ["easy", "medium", "hard"].includes(tag))).toHaveLength(1);
    }
  });

  it("uses every tag", () => {
    expect(Object.keys(challengeFacets().tags).sort()).toEqual([...ids].sort());
  });

  it("does not call Falling Triplets challenges untimed, because their pieces fall", () => {
    expect(findChallenges("", { tag: "no-timer" })).toHaveLength(648);
  });
});

describe("findChallenges", () => {
  it("finds each tag by every name and search word", () => {
    for (const id of ids) {
      const tag = TAGS[id];
      for (const word of [id, tag.en, tag.ja, tag.reading, ...tag.search.en, ...tag.search.ja])
        expect(
          findChallenges(word).some((entry) => entry.tags.includes(id)),
          `${id}: ${word}`,
        ).toBe(true);
    }
  });

  it("answers the searches that found nothing before", () => {
    expect(campaigns(findChallenges("magnetic puzzle"))).toEqual(["magnetic-blocks"]);
    expect(findChallenges("no falling clock")).toHaveLength(648);
    expect(all(findChallenges("連鎖"), "chain-reaction")).toBe(true);
    expect(campaigns(findChallenges("earthquake"))).toEqual(["arashi"]);
    expect(all(findChallenges("むずかしい 磁石"), "hard")).toBe(true);
  });

  it("reads katakana and hiragana alike", () => {
    expect(findChallenges("ぱずる")).toHaveLength(findChallenges("パズル").length);
  });

  it("puts an exact title first, combines filters and finds nothing for a made-up word", () => {
    expect(findChallenges("Clear Horizon")[0]?.title.en).toBe("Clear Horizon");
    const found = findChallenges("easy", { campaign: "gem-swap", tag: ["score-goal", "collect-goal"] });
    expect(all(found, "easy")).toBe(true);
    expect(campaigns(found)).toEqual(["gem-swap"]);
    expect(findChallenges("quetzalfloop")).toEqual([]);
    expect(findChallenges("")).toHaveLength(748);
  });

  it("counts each match once for each of its tags", () => {
    const { total, tags } = challengeFacets("", { campaign: "tsumiki" });
    expect(total).toBe(64);
    expect(tags.tsumiki).toBe(64);
    expect(tags.puzzle).toBe(64);
    expect(tags.gems).toBeUndefined();
  });
});
