---
title: "In a framework"
section: how-to
order: 8
description: "A Gem Swap board of buttons in React, Vue, Svelte and Angular."
---

The engines are plain functions with no framework code, so each framework holds a state and replaces it with what `applyAction` returns. Each of these is a Gem Swap board of buttons; the engine does the rules, and `advanceTicks` lets a swap settle.

## React

```tsx no-check
import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";
import { useState } from "react";

export function Board() {
  const [game, setGame] = useState(() => createGame({ seed: "hello" }));
  const [chosen, setChosen] = useState<number | null>(null);
  const press = (index: number) => {
    const swap = legalActions(game).find((a) => a.kind === "swap" && a.from === chosen && a.to === index);
    if (swap) setGame(advanceTicks(applyAction(game, swap).state, 200).state);
    setChosen(swap ? null : index);
  };
  return (
    <fieldset aria-label="Gem board" style={{ display: "grid", gridTemplateColumns: "repeat(8, 44px)", border: 0 }}>
      {game.board.map((gem, index) => (
        <button
          type="button"
          key={gem?.id ?? `empty-${index}`}
          aria-pressed={chosen === index}
          onClick={() => press(index)}
        >
          {gem?.colour}
        </button>
      ))}
    </fieldset>
  );
}
```

```tsx no-check
import { createRoot } from "react-dom/client";
import { Board } from "./board";

createRoot(document.getElementById("app")!).render(<Board />);
```

## Vue

```vue
<script setup lang="ts">
import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";
import { ref, shallowRef } from "vue";

const game = shallowRef(createGame({ seed: "hello" }));
const chosen = ref<number | null>(null);
function press(index: number) {
  const swap = legalActions(game.value).find((a) => a.kind === "swap" && a.from === chosen.value && a.to === index);
  if (swap) game.value = advanceTicks(applyAction(game.value, swap).state, 200).state;
  chosen.value = swap ? null : index;
}
</script>

<template>
  <div role="group" aria-label="Gem board" style="display: grid; grid-template-columns: repeat(8, 44px)">
    <button type="button" v-for="(gem, index) in game.board" :key="gem?.id ?? index" :aria-pressed="chosen === index" @click="press(index)">
      {{ gem?.colour }}
    </button>
  </div>
</template>
```

```ts no-check
import { createApp } from "vue";
import Board from "./Board.vue";

createApp(Board).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

```svelte
<script lang="ts">
  import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

  let game = $state.raw(createGame({ seed: "hello" }));
  let chosen = $state<number | null>(null);
  function press(index: number) {
    const swap = legalActions(game).find((a) => a.kind === "swap" && a.from === chosen && a.to === index);
    if (swap) game = advanceTicks(applyAction(game, swap).state, 200).state;
    chosen = swap ? null : index;
  }
</script>

<div role="group" aria-label="Gem board" style="display: grid; grid-template-columns: repeat(8, 44px)">
  {#each game.board as gem, index (gem?.id ?? index)}
    <button type="button" aria-pressed={chosen === index} onclick={() => press(index)}>{gem?.colour}</button>
  {/each}
</div>
```

```ts no-check
import { mount } from "svelte";
import Board from "./Board.svelte";

mount(Board, { target: document.getElementById("app")! });
```

## Angular

```ts no-check
import { Component, signal } from "@angular/core";
import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

@Component({
  selector: "app-board",
  template: `<div role="group" aria-label="Gem board" style="display: grid; grid-template-columns: repeat(8, 44px)">
    @for (gem of game().board; track gem?.id ?? index; let index = $index) {
      <button type="button" [attr.aria-pressed]="chosen() === index" (click)="press(index)">{{ gem?.colour }}</button>
    }
  </div>`,
})
export class BoardComponent {
  game = signal(createGame({ seed: "hello" }));
  chosen = signal<number | null>(null);
  press(index: number) {
    const swap = legalActions(this.game()).find((a) => a.kind === "swap" && a.from === this.chosen() && a.to === index);
    if (swap) this.game.set(advanceTicks(applyAction(this.game(), swap).state, 200).state);
    this.chosen.set(swap ? null : index);
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { BoardComponent } from "./board.component";

void bootstrapApplication(BoardComponent, { providers: [provideZonelessChangeDetection()] });
```
