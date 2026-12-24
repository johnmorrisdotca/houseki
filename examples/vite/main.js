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
