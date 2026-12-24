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
