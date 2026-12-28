let layer;
let card;
let badge;
let signature = "";
let dismissed = "";
const words = {
  en: {
    over: "Game over",
    won: "Level complete",
    done: "Run complete",
    daily: "Daily complete",
    score: "Final score",
    restart: "Try again",
    replay: "Play again",
    lesson: "Lesson complete",
    goal: "Goal complete",
    next: "Next level",
    view: "View board",
  },
  ja: {
    over: "ゲーム終了",
    won: "レベルクリア",
    done: "終了",
    daily: "今日のゲーム終了",
    score: "最終得点",
    restart: "もう一度",
    replay: "もう一度遊ぶ",
    lesson: "レッスン完了",
    goal: "目標達成",
    next: "次のレベル",
    view: "盤面を見る",
  },
};
function close() {
  dismissed = signature;
  layer.hidden = true;
  document.querySelector(".game-screen")?.focus({ preventScroll: true });
}
function setup() {
  if (layer) return;
  const screen = document.querySelector(".game-screen");
  badge = document.createElement("p");
  badge.className = "ending-badge";
  badge.hidden = true;
  screen.querySelector(".panel-head")?.after(badge);
  layer = document.createElement("div");
  layer.className = "ending-layer";
  layer.hidden = true;
  layer.innerHTML =
    '<section class="ending-card" role="dialog" tabindex="-1" aria-labelledby="ending-title" aria-describedby="ending-detail"><h2 id="ending-title"></h2><p id="ending-detail"></p><p id="ending-score"></p><div class="ending-actions"><button type="button" class="fam-button ending-restart" data-primary="true"></button><button type="button" class="fam-button ending-next"></button><button type="button" class="fam-button ending-view"></button></div></section>';
  screen.append(layer);
  card = layer.firstElementChild;
  layer.querySelector(".ending-view").addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !layer.closest("[hidden]")) {
      event.preventDefault();
      close();
    }
  });
}
export function updateEnding({
  phase,
  outcome,
  score,
  lang = "en",
  mode,
  level,
  next,
  onRestart,
  onNext,
  detail = "",
}) {
  setup();
  if (!["won", "lost", "finished"].includes(phase)) {
    layer.hidden = true;
    badge.hidden = true;
    signature = "";
    dismissed = "";
    return;
  }
  const t = words[lang] ?? words.en;
  const won = phase === "won" || outcome === "won";
  const title = won
    ? level?.lesson
      ? t.lesson
      : level
        ? t.won
        : t.goal
    : phase === "lost" || outcome === "lost"
      ? t.over
      : mode === "daily"
        ? t.daily
        : t.done;
  const nextSignature = `${phase}|${outcome}|${score}|${level?.id ?? ""}`;
  const entering = signature !== nextSignature;
  signature = nextSignature;
  badge.hidden = false;
  badge.textContent = `${won ? "✓" : "■"} ${title} · ${t.score}: ${score}`;
  card.querySelector("#ending-title").textContent = title;
  card.querySelector("#ending-detail").textContent = detail || (level?.title?.[lang] ?? "");
  card.querySelector("#ending-score").textContent = `${t.score}: ${score}`;
  const restart = card.querySelector(".ending-restart");
  restart.textContent = won || (phase === "finished" && outcome !== "lost") ? t.replay : t.restart;
  restart.onclick = onRestart;
  const nextButton = card.querySelector(".ending-next");
  nextButton.hidden = !won || !next;
  nextButton.textContent = t.next;
  nextButton.onclick = onNext;
  card.querySelector(".ending-view").textContent = t.view;
  layer.hidden = dismissed === signature;
  card.dataset.outcome = won ? "won" : phase === "lost" || outcome === "lost" ? "lost" : "finished";
  if (entering && !layer.closest("[hidden]")) {
    card.focus({ preventScroll: true });
    const rect = card.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) card.scrollIntoView({ block: "center", behavior: "instant" });
  }
}
