---
title: "Additional campaigns"
section: how-to
order: 6
description: "Magnetic Blocks, Shizen and Arashi, each with 128 fixed puzzles."
---

## Additional campaigns

```ts
import { createShizenLevel, createArashiLevel } from "@johnmorrisdotca/houseki/colour-chains";
import { createLevel } from "@johnmorrisdotca/houseki/magnetic-blocks";

const magneticStones = createShizenLevel(1);
const weather = createArashiLevel(1);
const bondedSquares = createLevel(1);
```

Each of these three campaigns has 128 fixed puzzles: 32 entry-level, 32 easy, 32 intermediate, 24 hard and 8 expert. All selected puzzles are regraded from measured evidence on an integer 1–100 scale, then ordered within those bands. Use its manifest for stable IDs, bilingual titles, objectives, difficulty marks and verified winning plans. Select Shizen or Arashi in the Colour Chains demo, or a challenge in Magnetic Blocks. A campaign uses a finite queue with no falling clock; the goal and progress appear beside the board. Fixed rules stay visible, and the result offers replay or the next challenge. See the [campaign contract](../design/CAMPAIGN-EXTENSIONS.md). The [review workflow](../design/CAMPAIGN-REVIEW-WORKFLOW.md) and [design worksheet](../design/CAMPAIGN-DESIGN-TEMPLATE.md) explain how to measure, review and improve future campaigns.

## The three campaigns that came after

Magnetic Blocks, Shizen and Arashi each have 128 fixed puzzles ordered from easy to hard, with stable IDs, titles in both languages, an objective and a verified winning plan. A campaign has a finite queue and no falling clock.

```ts
import { createArashiLevel, createShizenLevel, arashiLevelManifest, shizenLevelManifest } from "@johnmorrisdotca/houseki/colour-chains";
import { createLevel, levelManifest } from "@johnmorrisdotca/houseki/magnetic-blocks";

console.log(levelManifest.length, shizenLevelManifest.length, arashiLevelManifest.length);
console.log(levelManifest[0]!.title.en, "|", shizenLevelManifest[0]!.title.ja, "|", arashiLevelManifest[0]!.title.en);
console.log(createLevel(1).phase, createShizenLevel(1).settings.goal, createArashiLevel(1).settings.weather);
```

```text
128 128 128
Open landing 001 | 青いガイドでリバウンド | Leave space above the target
falling { kind: 'clear-targets', targetIds: [ 1, 2, 3 ] } frequent
```
