---
title: "Vite and webpack"
section: how-to
order: 14
description: "Install the package and draw a Gem Swap board in a Vite or webpack project."
---

Install it.

```sh
npm install @johnmorrisdotca/houseki
```

## Vite

The page.

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Houseki with Vite</title>
  </head>
  <body>
    <div id="board"></div>
    <script type="module" src="./main.js"></script>
  </body>
</html>
```

The script.

```js no-check
import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

const FILL = { red: "#c8372d", blue: "#2a5ea8", green: "#2f8a4f", gold: "#dfa11b", purple: "#7b4fa3", teal: "#1f9a9a" };

/** An eight-wide board of buttons: press one gem, then the one beside it. */
function showBoard(box) {
  let game = createGame({ seed: "hello" });
  let chosen = null;
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Gem board");
  box.style.cssText = "display: grid; grid-template-columns: repeat(8, 44px); gap: 4px";
  const draw = () => {
    box.replaceChildren(
      ...game.board.map((gem, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.style.cssText = `height: 44px; border-radius: 22px; background: ${FILL[gem.colour]}`;
        button.setAttribute("aria-label", gem.colour);
        button.setAttribute("aria-pressed", String(chosen === index));
        button.onclick = () => {
          const swap = legalActions(game).find((a) => a.kind === "swap" && a.from === chosen && a.to === index);
          if (swap) game = advanceTicks(applyAction(game, swap).state, 200).state;
          chosen = swap ? null : index;
          draw();
        };
        return button;
      }),
    );
  };
  draw();
}

// <div id="board"></div>
showBoard(document.getElementById("board"));
```

## webpack

The script makes its own box, so the page needs no HTML for it.

```js no-check
import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

const FILL = { red: "#c8372d", blue: "#2a5ea8", green: "#2f8a4f", gold: "#dfa11b", purple: "#7b4fa3", teal: "#1f9a9a" };

/** An eight-wide board of buttons: press one gem, then the one beside it. */
function showBoard(box) {
  let game = createGame({ seed: "hello" });
  let chosen = null;
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Gem board");
  box.style.cssText = "display: grid; grid-template-columns: repeat(8, 44px); gap: 4px";
  const draw = () => {
    box.replaceChildren(
      ...game.board.map((gem, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.style.cssText = `height: 44px; border-radius: 22px; background: ${FILL[gem.colour]}`;
        button.setAttribute("aria-label", gem.colour);
        button.setAttribute("aria-pressed", String(chosen === index));
        button.onclick = () => {
          const swap = legalActions(game).find((a) => a.kind === "swap" && a.from === chosen && a.to === index);
          if (swap) game = advanceTicks(applyAction(game, swap).state, 200).state;
          chosen = swap ? null : index;
          draw();
        };
        return button;
      }),
    );
  };
  draw();
}

showBoard(document.body.appendChild(document.createElement("div")));
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
