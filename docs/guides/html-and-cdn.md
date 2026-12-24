---
title: "A script tag from a CDN"
section: how-to
order: 12
description: "A Gem Swap board in one HTML file, with nothing to build."
---

The engines draw nothing, so the page draws the state. Save the file and serve it. `@0` is the major version.

## jsDelivr

```html no-check
<!doctype html>
<meta charset="utf-8">
<title>Gem Swap</title>
<style>
  #board { display: grid; grid-template-columns: repeat(8, 44px); gap: 4px; }
  #board button { width: 44px; height: 44px; border-radius: 22px; border: 2px solid #333; }
  #board button[aria-pressed="true"] { outline: 3px solid black; }
</style>
<p id="score" role="status"></p>
<div id="board"></div>
<script type="module">
  import { advanceTicks, applyAction, createGame, legalActions } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/houseki@0/dist/gem-swap.js";

  const FILL = { red: "#c8372d", blue: "#2a5ea8", green: "#2f8a4f", gold: "#dfa11b", purple: "#7b4fa3", teal: "#1f9a9a" };
  let game = createGame({ seed: "hello" });
  let chosen = null;

  function draw() {
    document.getElementById("score").textContent = `Score ${game.score}, moves ${game.moves}`;
    document.getElementById("board").replaceChildren(...game.board.map((gem, index) => {
      const button = document.createElement("button");
      button.style.background = FILL[gem.colour];
      button.setAttribute("aria-label", gem.colour);          // a colour is also a word
      button.setAttribute("aria-pressed", String(chosen === index));
      button.onclick = () => {
        const swap = legalActions(game).find((action) => action.kind === "swap" && ((action.from === chosen && action.to === index) || (action.from === index && action.to === chosen)));
        if (chosen !== null && swap) game = advanceTicks(applyAction(game, swap).state, 200).state;   // time is a count of ticks
        chosen = chosen === null || swap ? null : index;
        draw();
      };
      return button;
    }));
  }
  draw();
</script>
```

## unpkg

```html no-check
<!doctype html>
<meta charset="utf-8">
<title>Gem Swap</title>
<style>
  #board { display: grid; grid-template-columns: repeat(8, 44px); gap: 4px; }
  #board button { width: 44px; height: 44px; border-radius: 22px; border: 2px solid #333; }
  #board button[aria-pressed="true"] { outline: 3px solid black; }
</style>
<p id="score" role="status"></p>
<div id="board"></div>
<script type="module">
  import { advanceTicks, applyAction, createGame, legalActions } from "https://unpkg.com/@johnmorrisdotca/houseki@0/dist/gem-swap.js";

  const FILL = { red: "#c8372d", blue: "#2a5ea8", green: "#2f8a4f", gold: "#dfa11b", purple: "#7b4fa3", teal: "#1f9a9a" };
  let game = createGame({ seed: "hello" });
  let chosen = null;

  function draw() {
    document.getElementById("score").textContent = `Score ${game.score}, moves ${game.moves}`;
    document.getElementById("board").replaceChildren(...game.board.map((gem, index) => {
      const button = document.createElement("button");
      button.style.background = FILL[gem.colour];
      button.setAttribute("aria-label", gem.colour);          // a colour is also a word
      button.setAttribute("aria-pressed", String(chosen === index));
      button.onclick = () => {
        const swap = legalActions(game).find((action) => action.kind === "swap" && ((action.from === chosen && action.to === index) || (action.from === index && action.to === chosen)));
        if (chosen !== null && swap) game = advanceTicks(applyAction(game, swap).state, 200).state;   // time is a count of ticks
        chosen = chosen === null || swap ? null : index;
        draw();
      };
      return button;
    }));
  }
  draw();
</script>
```
