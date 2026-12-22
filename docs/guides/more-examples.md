---
title: "More examples"
section: how-to
order: 8
description: "A bot that plays, a Stone Collapse move and a page played with the keyboard."
---

## A bot that plays a free game

An engine lists what may be done now (`legalActions`), so a bot needs no knowledge of the rules. This one moves and cycles at random from a seeded stream and places every triplet, on the compact board, until the well is full.

```ts
import { advanceTicks, applyAction, createGame } from "@johnmorrisdotca/houseki/falling-triplets";

function stream(seed: number) {                            // a small seeded generator: the same game every run
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = stream(5);
let game = createGame({ mode: "relaxed", seed: "bot", preset: "compact" });
let pieces = 0;
while (game.phase === "falling" && pieces < 300) {
  for (let step = Math.floor(random() * 5); step > 0; step -= 1) game = applyAction(game, { kind: random() < 0.5 ? "left" : "right" }).state;
  if (random() < 0.5) game = applyAction(game, { kind: "cycle-forward" }).state;
  game = advanceTicks(applyAction(game, { kind: "place" }).state, 100).state;
  pieces += 1;
}
console.log(pieces, "triplets;", game.phase, "with score", game.score);
```

```text
11 triplets; lost with score 30
```

## Stone Collapse: choose a group, look, then confirm

Stone Collapse is chosen by group: select a stone, read the score of the preview in `statusOf`, then `confirm` or `cancel`. Nothing is spent until it is confirmed.

```ts
import { applyAction, createGame, legalActions, statusOf } from "@johnmorrisdotca/houseki/stone-collapse";

let game = createGame({ seed: "x" });
const firstGroup = legalActions(game)[0]!;                  // select the first stone that has a group
console.log(firstGroup);
game = applyAction(game, firstGroup).state;
console.log("preview", statusOf(game).previewScore, "points; actions now:", legalActions(game).slice(-2));
const confirmed = applyAction(game, { kind: "confirm" });
console.log(confirmed.accepted, "score", statusOf(confirmed.state).score);
```

```text
{ kind: 'select', stoneId: 3 }
preview 10 points; actions now: [ { kind: 'confirm' }, { kind: 'cancel' } ]
true score 10
```

## A page that plays a level with the keyboard

The demo's players are the worked example of drawing the states: `demo/chains.js`, `demo/blocks.js`, `demo/tsumiki.js`, `demo/tools.js` and `demo/demo.js` are plain DOM, with the keyboard and keypad scheduled through `createInputScheduler`, which turns held keys into actions on a count of ticks.

```ts no-run
import { actionsForTick, advanceTicks, applyAction, createInputScheduler, createLevel, queueInputEdge } from "@johnmorrisdotca/houseki/falling-triplets";

let game = createLevel(1);
let input = createInputScheduler();
addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") input = queueInputEdge(input, { kind: "left" });
  if (event.key === "ArrowRight") input = queueInputEdge(input, { kind: "right" });
  if (event.key === " ") input = queueInputEdge(input, { kind: "hard-drop" });
});
setInterval(() => {                                  // the page owns the clock; the engine counts ticks
  const [actions, next] = actionsForTick(input);
  input = next;
  for (const action of actions) game = applyAction(game, action).state;
  game = advanceTicks(game, 1).state;
}, 50);
```
