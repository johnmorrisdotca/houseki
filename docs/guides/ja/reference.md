---
title: "エントリーポイント、見た目、制限"
section: explanation
order: 11
description: "エントリーポイント、最初に覚える呼び出し、デモの色、制限です。"
---

## エントリーポイント

| 読み込み先 | 内容 |
| --- | --- |
| `@johnmorrisdotca/houseki` | すべてのエンジン。ゲームごとに `fallingTriplets`、`stoneCollapse`、`colourChains`、`gemSwap`、`nature`、`magneticBlocks` にまとめています |
| `@johnmorrisdotca/houseki/falling-triplets` | 三つの宝石：100のチャレンジ、3つのレッスン、保存 |
| `@johnmorrisdotca/houseki/colour-chains` | 色の連鎖：50のチャレンジ、3つのレッスン、自然と嵐のキャンペーン |
| `@johnmorrisdotca/houseki/stone-collapse` | ストーンコラプス：100のチャレンジ、3つのレッスン、ヒント、元に戻す、ためて使う道具 |
| `@johnmorrisdotca/houseki/gem-swap` | ジェムスワップ：50のチャレンジ、3つのレッスン、ヒント、元に戻す、ためて使う道具、ブラックホール |
| `@johnmorrisdotca/houseki/magnetic-blocks` | 磁石ブロック：つながった四角、磁石の床、128のチャレンジ |
| `@johnmorrisdotca/houseki/tsumiki` | 積み木：8×8の盤に3つの形、64のチャレンジ、3つのレッスン、毎日のチャレンジ、保存 |
| `@johnmorrisdotca/houseki/nature` | 決まった結果になる引き寄せ、跳ね返り、環境の処理 |
| `@johnmorrisdotca/houseki/catalogue` | 全748チャレンジの種類ごとのタグと、英語と日本語の `findChallenges`、`challengeFacets` |

## 最初に覚える呼び出し

| 呼び出し | 働き |
| --- | --- |
| `createGame(options)` and `createLevel(number)` | シードから自由に遊ぶゲームを作る、難しさ順のチャレンジを作る |
| `applyAction(state, action)` | `{ state, events, accepted }`：新しい状態、起きたこと、操作が許されたか |
| `advanceTicks(state, n)` | 時間の経過。時計ではなく、刻みの数で指定します |
| `legalActions(state)` | 今できる操作のすべて |
| `encodeGame(state)` and `decodeGame(text)` | ゲームを文字列で保存し、戻します。確認に通らない保存はエラーで拒否します |
| `statusOf(state)` | 状態（phase）、点数、画面に出すために必要な情報 |

## 見た目の変更

エンジンは何も描きません。デモのプレイヤーの色は、ファミリー共通のスタイルシート `demo/family.css` から来ています。ページ、文字、アクセント、盤を置くフェルトのカスタムプロパティがあり、`prefers-color-scheme` に従います。ヘッダーでは5種類の布（緑、青、赤、黒、木）を選べます。盤は `demo/houseki.css` で独自の `--board`、`--frame`、`--gem-edge` を加え、盤の素材（象牙、石板、木）も選べます。宝石は色だけでなく記号でも見分けられるので、どの布を選んでも色が隠れることはありません。

## 制限

| 項目 | 制限 |
| --- | --- |
| 色の数 | 4から6 |
| 色の連鎖 | 5から16列、見える行は12から32 |
| 磁石ブロック | 4から16列、4から32行。デモでは最大200ブロック |
| ストーンコラプス | 6×8から16×10、深い8×32までの用意された大きさ。形のある盤はマスクで指定 |
| 積み木 | 8×8の盤1つ。トレーに3つの形 |
| 毎日のチャレンジ | 標準の盤と色の数だけ。日付から作ります |
| 保存 | 行った操作の再生で、読み込むときに確認します。記録と合わない保存は拒否します |
| 道具 | 持てる数に上限があり、通常の消去で得ます。毎日のチャレンジと用意されたチャレンジにはありません |
