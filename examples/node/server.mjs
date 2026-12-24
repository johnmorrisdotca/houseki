// A server plays a move by the rules. No DOM, no browser globals.
import { advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

const game = createGame({ seed: "hello" });
const moved = advanceTicks(applyAction(game, legalActions(game)[0]).state, 200).state;
console.log(moved.moves, moved.phase);
