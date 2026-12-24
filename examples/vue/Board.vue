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
