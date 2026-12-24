import { type Action, advanceTicks, applyAction, createGame, legalActions } from "@johnmorrisdotca/houseki/gem-swap";

const game = createGame({ seed: "hello" });
const first: Action | undefined = legalActions(game)[0];
const next = first ? advanceTicks(applyAction(game, first).state, 200).state : game;
console.log(next.moves, typeof next.score);
