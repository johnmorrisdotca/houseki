---
title: "エンジンを使う"
section: how-to
order: 2
description: "読み込み先、共通の呼び出し、デモの動かし方です。"
---

ゲームは `@johnmorrisdotca/houseki/falling-triplets`、`@johnmorrisdotca/houseki/stone-collapse`、`@johnmorrisdotca/houseki/colour-chains`、`@johnmorrisdotca/houseki/gem-swap`、`@johnmorrisdotca/houseki/magnetic-blocks`、`@johnmorrisdotca/houseki/tsumiki` から直接読み込めます。引き寄せ、跳ね返り、環境の決まった処理は `@johnmorrisdotca/houseki/nature` です。メインのエントリー `@johnmorrisdotca/houseki` は、同じ名前を `fallingTriplets`、`stoneCollapse`、`colourChains`、`gemSwap`、`nature`、`magneticBlocks`、`tsumiki` の名前空間にまとめています。エンジンは DOM、保存領域、ネットワークに触れません。

どのエンジンも同じように使えます。

```ts
import { createGame, createLevel, applyAction, advanceTicks, legalActions, encodeGame, decodeGame } from "@johnmorrisdotca/houseki/colour-chains";

const level = createLevel(1);                       // a graded challenge; createGame({ seed }) is a free game
const move = applyAction(level, { kind: "rotate-clockwise" });
move.accepted;                                      // false when the action is not allowed
move.events;                                        // what happened, in order, for a screen to animate
const later = advanceTicks(move.state, 30).state;   // time is a count of ticks, never the clock
const saved = encodeGame(later);                    // a string; decodeGame(saved) is the same game again
```

どの関数も新しい状態を返し、渡した状態は変えません。`legalActions(state)` は今できることの一覧を返すので、ボットやテストはルールを知らなくてもかまいません。盤面いっぱいの2つのゲーム（ジェムスワップとストーンコラプス）には、元に戻す操作とヒント（ジェムスワップは `undoGame` と `hintGame`、ストーンコラプスは `undo` と `requestHint`）、やり直しもあります。ためて使う道具は、それぞれ独立した操作です。

デモ全体を動かすには `pnpm install && pnpm site` を実行し、`site/` を静的サーバーで公開します。デモのページのアドレスに `?seed=anything` を付けると同じ盤でもう一度始められ、`?lang=ja` で日本語になります。
