---
title: "TypeScript and Node"
section: how-to
order: 15
description: "Every export is typed, and the engines run on a server."
---

## TypeScript

```ts no-check
import { type Action, advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

const game = createGame({ seed: "hello" });
const first: Action | undefined = legalActions(game)[0];
const next = first ? advanceTicks(applyAction(game, first).state, 200).state : game;
console.log(next.moves, typeof next.score);
```

## Node

No DOM is needed.

```js no-check
// A server plays a move by the rules. No DOM, no browser globals.
import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

const game = createGame({ seed: "hello" });
const moved = advanceTicks(applyAction(game, legalActions(game)[0]).state, 200).state;
console.log(moved.moves, moved.phase);
```
