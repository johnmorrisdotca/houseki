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
