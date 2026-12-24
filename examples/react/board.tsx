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
