---
title: "そのほかの使用例"
section: how-to
order: 8
description: "ボット、ストーンコラプスの手、キーボードで遊ぶページの例です。"
---

## 自由に遊ぶゲームをプレイするボット

エンジンは今できることの一覧（`legalActions`）を返すので、ボットはルールを知らなくてもかまいません。この例は、シード付きの乱数で移動と回転をして、小さい盤に三つの宝石を井戸がいっぱいになるまで置きます。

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

## ストーンコラプス：グループを選び、確かめてから確定する

ストーンコラプスはグループで選びます。石を選び、`statusOf` で予告の点数を読んでから、`confirm` か `cancel` をします。確定するまで何も消費しません。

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

## キーボードでレベルを遊ぶページ

デモのプレイヤーが、状態を描く実際の例です。`demo/chains.js`、`demo/blocks.js`、`demo/tsumiki.js`、`demo/tools.js`、`demo/demo.js` はただの DOM で、キーボードとテンキーは `createInputScheduler` で処理します。これは、押し続けたキーを時間の刻み数に応じた操作に変えます。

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
