<p align="center"><a href="https://johnmorrisdotca.github.io/houseki/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/thumbnail.png" alt="Houseki: a Gem Swap board of round gems in five colours, each marked with its own shape." width="1200"></picture></a></p>

<h1 align="center">Houseki <sub>宝石</sub> — Match-3 gem puzzles</h1>

<p align="center"><strong>Five original gem and stone puzzle games for JavaScript and TypeScript.</strong><br>
Falling Triplets, Colour Chains, Stone Collapse and Gem Swap: each an immutable, seeded rules engine that runs anywhere, with graded challenges and lessons, saves that replay to the same board, and a keyboard, keypad and touch player in the demo. Magnetic Blocks adds bonded squares, a magnetic floor and its own campaign. Shizen and Arashi each add a separate Colour Chains campaign. In English and Japanese. No dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript 向けの、宝石と石のオリジナルパズルゲーム5種です。</strong><br>
三つの宝石、色の連鎖、ストーンコラプス、ジェムスワップは、どれも状態を変更せず、シードで決まるルールエンジンで、どこでも動きます。難しさ順のチャレンジとレッスン、同じ盤を再現する保存があり、デモではキーボード、テンキー、タッチで遊べます。磁石ブロックは、つながった四角、磁石の床、独自のキャンペーンを加えます。自然と嵐は、それぞれ色の連鎖の別のキャンペーンです。英語と日本語に対応し、依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/houseki/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/houseki/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/houseki"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/houseki?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-2f5d4a">
  <a href="https://johnmorrisdotca.github.io/houseki/docs/api/main/index.html"><img alt="189.2 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-189.2%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/houseki#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page header with its language chooser, the Docs and API reference links, five cloth patches and the Help switch, the page chooser (Falling Triplets, Colour Chains, Gem Swap and Stone Collapse chosen, Magnetic Blocks), the settings column, and Gem Swap on green felt: an eight by eight board of red, blue, green, gold and purple gems with a permanent symbol on each, and the tool tray beside it with Bomb, Row clear and Colour clear" width="600">
</picture>
<br><em>The demo on a desk: Gem Swap with its tool tray.<br>パソコンのデモ：道具のトレーがあるジェムスワップ。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: the Gem Swap board of gems with their symbols, and under it the tool tray, 道具箱, with the bomb, row and colour tools, the confirm and cancel buttons, and the hint and reshuffle buttons" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.<br>スマートフォン。日本語表示で、端末のライトとダークに合わせます。</em>
</td>
</tr>
</table>

<p align="center"><a href="https://johnmorrisdotca.github.io/houseki/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/houseki/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/houseki/api.html">API reference</a></p>

Houseki is a set of match-style puzzle games made to be dropped into a page or a server. Every game is a set of plain functions on plain data: a state in, a new state out, nothing read from the page, the clock or the network. The demo's players draw those states, and a person can play them with the keyboard, a keypad or a finger.

Houseki は、ページやサーバーに組み込んで使う、そろえて消すパズルゲームのセットです。どのゲームも、ただのデータを扱うただの関数です。状態を渡すと新しい状態が返り、ページ、時計、ネットワークからは何も読みません。デモのプレイヤーがその状態を描き、キーボード、テンキー、指で遊べます。

## In 30 seconds / 30秒で

```sh
npm install @johnmorrisdotca/houseki
```

```ts
import { createGame, applyAction, advanceTicks } from "@johnmorrisdotca/houseki/falling-triplets";

let game = createGame({ mode: "relaxed", seed: "first-game" });
game = applyAction(game, { kind: "cycle-forward" }).state;
game = applyAction(game, { kind: "place" }).state;
game = advanceTicks(game, 22).state;
```

Every engine is a path of its own, and the main entry groups them by game:

エンジンはそれぞれ独立した読み込み先を持ち、メインのエントリーはゲームごとにまとめています。

```ts
import { colourChains } from "@johnmorrisdotca/houseki";

const firstChallenge = colourChains.createLevel(1);
const goal = firstChallenge.settings.goal;
```

Or straight from a page, with nothing to build:

ビルドなしで、ページから直接使うこともできます。

```html
<script type="module">
  import { createGame } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/houseki@0/dist/gem-swap.js";
  const game = createGame({ seed: "hello" });
</script>
```

## Who it is for / こんな人向け

- **Game and puzzle sites** that want match games with the rules already right: challenges everybody plays alike, a win that is witnessed, and saves that cannot drift.
  **ゲームやパズルのサイト**：ルールが最初から正しく作られた、そろえて消すゲームがほしい場合に向いています。誰もが同じように遊ぶチャレンジ、手順で確かめられる勝ち、ずれることのない保存があります。
- **Anyone who needs the rules without a screen**: a server that checks a finished game, a test that plays a campaign, a bot, a solver. Every engine is deterministic from its seed.
  **画面なしでルールが必要な人**：終わったゲームを確かめるサーバー、キャンペーンを通して遊ぶテスト、ボット、ソルバーなどです。どのエンジンも、シードから同じ結果になります。
- **Teachers and parents**: nothing is timed against you in Relaxed play, every colour has its own permanent symbol, and every word is plain.
  **先生と保護者**：じっくり考えるモードでは時間に追われません。色にはそれぞれ決まった記号があり、言葉はどれもやさしいものです。

## Features / 機能

- **Six games**, each its own engine and its own entry point: [Falling Triplets](docs/design/01-FALLING-TRIPLETS.md), [Stone Collapse](docs/design/02-STONE-COLLAPSE.md), [Colour Chains](docs/design/03-COLOUR-CHAINS.md), [Gem Swap](docs/design/04-GEM-SWAP.md), [Magnetic Blocks](docs/design/CAMPAIGN-EXTENSIONS.md) and Tsumiki.
  **6つのゲーム**：それぞれ独立したエンジンと読み込み先があります。[三つの宝石](docs/design/01-FALLING-TRIPLETS.md)、[ストーンコラプス](docs/design/02-STONE-COLLAPSE.md)、[色の連鎖](docs/design/03-COLOUR-CHAINS.md)、[ジェムスワップ](docs/design/04-GEM-SWAP.md)、[磁石ブロック](docs/design/CAMPAIGN-EXTENSIONS.md)、積み木です。
- **Graded campaigns and lessons**: 100 Falling Triplets, 50 Colour Chains, 100 Stone Collapse, 50 Gem Swap, 128 Magnetic Blocks, 128 Shizen, 128 Arashi and 64 Tsumiki challenges (748 total), ordered by measured difficulty, each with a recorded winning play that the tests replay, and three guided lessons for each game. The boards are original, regenerated from a script, and a challenge keeps its identity if the order changes.
  **難しさ順のキャンペーンとレッスン**：三つの宝石100、色の連鎖50、ストーンコラプス100、ジェムスワップ50、磁石ブロック128、自然128、嵐128、積み木64のチャレンジ（全部で748）があります。測った難しさの順に並び、どれにもテストで再生する勝利の手順があり、各ゲームに3つの案内付きレッスンがあります。盤はオリジナルで、スクリプトから作り直せます。順番が変わっても、各チャレンジの ID は変わりません。
- **Three modes**: Relaxed (no clock, plan each move), Arcade (a timer drops the pieces) and Daily (the same board for everyone on a date).
  **3つのモード**：じっくり考える（時計なしで1手ずつ考える）、時間で落ちる（タイマーで駒が落ちる）、毎日のチャレンジ（同じ日は誰でも同じ盤）。
- **Seeded and replayable**: a state is made from a seed and a list of actions, so a save is that list, and it decodes to exactly the board it came from.
  **シードで決まり、再生できます**：状態はシードと操作の一覧から作るので、保存はその一覧です。読み込むと、元の盤とまったく同じになります。
- **Configurable boards**: presets from compact to extra wide and deep, custom sizes within stated limits, up to six colours, and shaped boards (heart, star, hexagon) for the full-board games.
  **設定できる盤**：小さいものから横に広く深いものまでの用意された大きさ、決まった範囲内の自由な大きさ、最大6色、盤面いっぱいのゲーム用の形のある盤（ハート、星、六角形）があります。
- **Stored tools** for Gem Swap (Bomb, Row clear, Colour clear) and Stone Collapse (Bomb, Pick): select a tool and a stone, look at the highlighted effect, then confirm or cancel. A run that uses a tool is marked assisted. An optional earned Black Hole shrinks as it consumes nearby gems.
  **ためて使う道具**：ジェムスワップ（爆弾、行の消去、色の消去）とストーンコラプス（爆弾、ピック）にあります。道具と石を選び、光って示される効果を見てから、確定か取り消しをします。道具を使ったプレイは、補助ありと記録されます。任意の獲得できるブラックホールは、近くの宝石を取り込むたびに小さくなります。
- **Nature, optional**: Shizen magnetic stones with one bounded rebound, and Arashi weather, a rare or frequent earthquake that jumbles stones and lightning that removes exposed ones, on a seeded schedule.
  **自然の要素（任意）**：自然の磁石の石と1回だけの跳ね返り、嵐の天候（石をかき混ぜる地震と、むき出しの石を取り除く雷）が、シードで決まる予定どおりに起こります。まれか頻繁かを選べます。
- **Magnetic Blocks**: bonded 2×2 squares, a floor that turns magnetic on a schedule, a one-use Floor Switch and impact drops. Its 128 challenges progress from forgiving landings to coupled support clearings and a necessary Floor Switch. Impact remains configurable in free play.
  **磁石ブロック**：つながった2×2の四角、予定どおりに磁石になる床、1回だけ使える床の切り替え、衝撃のある落下があります。128のチャレンジは、失敗しにくい着地から、つながりを利用して支えを消すもの、床の切り替えが必要なものへと進みます。自由に遊ぶときは、衝撃の設定も変えられます。
- **Accessible**: permanent colour symbols, keyboard and keypad control, an Animation setting that is on by default and a reduced-motion choice that is respected.
  **アクセシビリティ**：色ごとの決まった記号、キーボードとテンキーでの操作、初期状態でオンのアニメーション設定、動きを減らす選択の反映があります。
- **Light and dark** that follow the device, in the demo's family look.
  デモはファミリー共通の見た目で、端末に合わせて**ライトとダーク**になります。
- **English and Japanese** words for every lesson, challenge, button and line of the demo.
  デモのレッスン、チャレンジ、ボタン、すべての行が**英語と日本語**です。
- **Zero dependencies**, for the package and for the demo.
  パッケージもデモも、**依存パッケージはありません**。

### The games / ゲーム一覧

| Game / ゲーム | Entry / エントリー | You / 操作 | A match is / そろえ方 | Challenges / チャレンジ数 |
| --- | --- | --- | --- | --- |
| Falling Triplets | `falling-triplets` | cycle a falling vertical triplet and place it<br>落ちてくる縦の三つの宝石の色を回して置く | a line of three, across, down or diagonal<br>縦、横、斜めに3つ並ぶ | 100 |
| Stone Collapse | `stone-collapse` | select a connected group and confirm<br>つながったグループを選んで確定する | two or more touching stones of one colour<br>同じ色の石が2つ以上触れている | 100 |
| Colour Chains | `colour-chains` | rotate a falling pair<br>落ちてくる2つ組を回す | a group of four or more<br>4つ以上のグループ | 50 |
| Gem Swap | `gem-swap` | swap two neighbours<br>隣り合う2つを入れ替える | a run of three or more, which can make special gems<br>3つ以上の並び（特殊な宝石ができることがあります） | 50 |
| Magnetic Blocks | `magnetic-blocks` | rotate a falling 2×2 block<br>落ちてくる2×2のブロックを回す | four connected gems, with Calm/Pull settling<br>4つの宝石がつながる（穏やか／引き寄せで落ち着く） | 128 |
| Tsumiki | `tsumiki` | lay three shapes on an 8×8 board<br>8×8の盤に3つの形を置く | a full row or column<br>行か列がすべて埋まる | 64 |
| Shizen | `colour-chains` | anticipate marked stones and rebound<br>印の付いた石と跳ね返りを先読みする | four connected gems after attraction<br>引き寄せの後に4つの宝石がつながる | 128 |
| Arashi | `colour-chains` | plan around earthquakes and lightning<br>地震と雷を考えて計画する | four connected gems after weather<br>天候の後に4つの宝石がつながる | 128 |

### What's in it / 内容

Each picture is the real game, drawn by the demo's player from the package's engine and taken with `pnpm screenshots:readme`, in light and dark. The board is the same seed every time, so the pictures are the same each run.

どの画像も実際のゲームで、デモのプレイヤーがパッケージのエンジンから描き、`pnpm screenshots:readme` でライトとダークを撮ったものです。盤は毎回同じシードなので、何度撮っても同じ画像になります。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/falling-triplets-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/falling-triplets-desk-light.webp" alt="Falling Triplets on a desk after six placed triplets: a tall pale well in a wooden frame with a heap of gems at the bottom, each with a permanent symbol, the Next column of three triplets beside it, the line Place the triplet and the buttons for the arrows, Reverse cycle, Cycle, Place and Pause under it" width="360">
</picture>
<br><em><strong>Falling Triplets.</strong> Cycle the colours of a falling vertical triplet and place it; three in a line, across, down or diagonal, clear.<br><strong>三つの宝石。</strong>落ちてくる縦の三つの宝石の色を回して置きます。縦、横、斜めに3つ並ぶと消えます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/colour-chains-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/colour-chains-desk-light.webp" alt="Colour Chains on a desk after six placed pairs: a tall pale well with a heap of gems at the bottom and a pair of gems at the top, the Next pair beside it, and the buttons for the arrows, Rotate left, Rotate right, Place and Pause under it" width="360">
</picture>
<br><em><strong>Colour Chains.</strong> Rotate a falling pair; four or more of a colour connected clear, and the stones above fall and may clear again.<br><strong>色の連鎖。</strong>落ちてくる2つ組を回します。同じ色が4つ以上つながると消え、上の石が落ちてまた消えることもあります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/gem-swap-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/gem-swap-desk-light.webp" alt="Gem Swap on a desk: an eight by eight board of gems in a wooden frame with the top-left gem selected, and the Tool tray beside it with Bomb × 1, Row clear × 1 and Colour clear × 1, the counter 0/12 ordinary clears toward the next tool, and the Confirm, Cancel, Hint and Reshuffle buttons" width="400">
</picture>
<br><em><strong>Gem Swap.</strong> Swap two neighbours to make a run of three or more; stored tools are previewed, then confirmed or cancelled.<br><strong>ジェムスワップ。</strong>隣り合う2つを入れ替えて3つ以上並べます。ためた道具は、予告を見てから確定か取り消しをします。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/stone-collapse-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/stone-collapse-desk-light.webp" alt="Stone Collapse on a desk: a board of gems in a wooden frame, ten rows of eight, and the Tool tray beside it with Bomb × 1 and Pick × 1, the counter 0/12 ordinary clears toward the next tool, and the Confirm and Cancel buttons, with the line Choose a group or a tool" width="400">
</picture>
<br><em><strong>Stone Collapse.</strong> Select a connected group of two or more stones of one colour, read the preview, and confirm.<br><strong>ストーンコラプス。</strong>同じ色の石が2つ以上つながったグループを選び、予告を見て確定します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/magnetic-blocks-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/magnetic-blocks-desk-light.webp" alt="Magnetic Blocks, challenge 1, on a desk: a well with bonded two-by-two blocks of gems along the floor, a falling block at the top, the Next floor and Current floor chips showing Calm, the objective Marked gem 0/3, the Floor Switch panel with Calm, Pull and Cancel buttons, and the buttons for the arrows, Rotate left, Rotate right, Hard drop, Place and Pause" width="360">
</picture>
<br><em><strong>Magnetic Blocks.</strong> Bonded 2×2 squares, a floor that turns magnetic on a schedule, and a one-use Floor Switch.<br><strong>磁石ブロック。</strong>つながった2×2の四角、予定どおりに磁石になる床、1回だけ使える床の切り替えがあります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/shizen-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/shizen-desk-light.webp" alt="Shizen challenge 1 on a desk: a Colour Chains well with a few gems at the bottom and a pair at the top, the objective Target gems cleared 0 / 3 with a progress bar, Pieces left: 3, and the Next pair beside it" width="360">
</picture>
<br><em><strong>Shizen.</strong> Colour Chains with magnetic stones and one bounded rebound: a finite queue, a goal and a count of pieces left.<br><strong>自然。</strong>磁石の石と1回だけの跳ね返りがある色の連鎖です。駒の数が決まっていて、目標と残りの数が出ます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/arashi-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/arashi-desk-light.webp" alt="Arashi challenge 1 on a desk: a Colour Chains well with a few gems at the bottom and a pair at the top, the objective Target gems cleared 0 / 1 with a progress bar, Pieces left: 4, and the Next pair beside it" width="360">
</picture>
<br><em><strong>Arashi.</strong> Colour Chains with weather: plan around earthquakes that jumble stones and lightning that removes exposed ones.<br><strong>嵐。</strong>天候のある色の連鎖です。石をかき混ぜる地震と、むき出しの石を取り除く雷を考えて進めます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/tool-tray-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/houseki/main/docs/images/tool-tray-phone-light.webp" alt="The Gem Swap board and its tool tray on a phone: an eight by eight board of gems with their symbols, and under it the Tool tray with the Bomb × 1, Row clear × 1 and Colour clear × 1 buttons, the counter 0/12 ordinary clears toward the next tool, the Confirm, Cancel, Hint and Reshuffle buttons and the line Choose a gem or a tool" width="240">
</picture>
<br><em><strong>On a phone.</strong> The tool tray sits under the board, and every button is at least 44 pixels high.<br><strong>スマートフォン。</strong>道具のトレーは盤の下にあり、どのボタンも高さ44ピクセル以上です。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install match-3@npm:@johnmorrisdotca/houseki
```

```ts no-check
import { fallingTriplets } from "match-3";
console.log(fallingTriplets.createGame({seed:"docs"}).phase);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/houseki
# or: pnpm add @johnmorrisdotca/houseki
# or: yarn add @johnmorrisdotca/houseki
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler imports an engine from a CDN (`@0` is the major version): see the first example under [Examples](#examples--使用例).

ES モジュール専用で型が付いています。ブラウザの外では Node 22 以降が必要です。バンドラーを使わないページは、CDN からエンジンを読み込みます（`@0` はメジャーバージョンです）。[使用例](#examples--使用例)の最初の例をご覧ください。

The import paths, the calls every engine shares and how to run the demo are in [using-engines.md](docs/guides/using-engines.md).

読み込み先、どのエンジンにも共通の呼び出し、デモの動かし方は次のガイドにあります：[日本語版](docs/guides/ja/using-engines.md)。

The three campaigns added after the first four are in [additional-campaigns.md](docs/guides/additional-campaigns.md).

後から加わった3つのキャンペーンは次のガイドにあります：[日本語版](docs/guides/ja/additional-campaigns.md)。

Gem Swap boards in React, Vue, Svelte and Angular are in [frameworks.md](docs/guides/frameworks.md).

React、Vue、Svelte、Angular のジェムスワップの盤は次のガイドにあります：[日本語版](docs/guides/ja/frameworks.md)。

A game can also sit in any page as an iframe, with nothing to install:

何もインストールせずに、ゲームを iframe でページに置くこともできます。

```html
<iframe src="https://johnmorrisdotca.github.io/houseki/embed.html?game=gem-swap&amp;lang=en" title="Houseki" width="480" height="775" loading="lazy" style="border: 0; max-width: 100%"></iframe>
```

A [script tag from a CDN](docs/guides/html-and-cdn.md), an [iframe](docs/guides/embed-in-an-iframe.md), [Vite and webpack](docs/guides/bundlers.md) and [TypeScript and Node](docs/guides/typescript-and-node.md) each have a guide, with code that `pnpm test:usage` runs.

[CDN のスクリプトタグ](docs/guides/ja/html-and-cdn.md)、[iframe](docs/guides/ja/embed-in-an-iframe.md)、[Vite と webpack](docs/guides/ja/bundlers.md)、[TypeScript と Node](docs/guides/ja/typescript-and-node.md)には、それぞれガイドがあり、コードは `pnpm test:usage` で実行して確かめています。

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print.

どの例も、そのままコピーすれば動きます。TypeScript の例は、CI でビルドしたパッケージに対して実行しているので（`pnpm test:readme`）、当て推量はありません。示している出力は、実際に表示される内容です。

### A Gem Swap board in a page, with no bundler / バンドラーなしでページにジェムスワップの盤を置く

The engine draws nothing, so a page draws the state. Save this as a file and serve it: an eight-by-eight board of buttons, press one gem and then the one beside it, and the swap is made if the rules allow it. The module comes from a CDN, and `@0` is the major version.

エンジンは何も描かないので、ページが状態を描きます。これをファイルに保存して公開してください。8×8のボタンの盤が出るので、宝石を1つ押してから隣を押すと、ルールで許されれば交換されます。モジュールは CDN から読み込み、`@0` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Gem Swap</title>
<style>
  #board { display: grid; grid-template-columns: repeat(8, 44px); gap: 4px; }
  #board button { width: 44px; height: 44px; border-radius: 22px; border: 2px solid #333; }
  #board button[aria-pressed="true"] { outline: 3px solid black; }
</style>
<p id="score" role="status"></p>
<div id="board"></div>
<script type="module">
  import { advanceTicks, applyAction, createGame, legalActions } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/houseki@0/dist/gem-swap.js";

  const FILL = { red: "#c8372d", blue: "#2a5ea8", green: "#2f8a4f", gold: "#dfa11b", purple: "#7b4fa3", teal: "#1f9a9a" };
  let game = createGame({ seed: "hello" });
  let chosen = null;

  function draw() {
    document.getElementById("score").textContent = `Score ${game.score}, moves ${game.moves}`;
    document.getElementById("board").replaceChildren(...game.board.map((gem, index) => {
      const button = document.createElement("button");
      button.style.background = FILL[gem.colour];
      button.setAttribute("aria-label", gem.colour);          // a colour is also a word
      button.setAttribute("aria-pressed", String(chosen === index));
      button.onclick = () => {
        const swap = legalActions(game).find((action) => action.kind === "swap" && ((action.from === chosen && action.to === index) || (action.from === index && action.to === chosen)));
        if (chosen !== null && swap) game = advanceTicks(applyAction(game, swap).state, 200).state;   // time is a count of ticks
        chosen = chosen === null || swap ? null : index;
        draw();
      };
      return button;
    }));
  }
  draw();
</script>
```

### A challenge won by its recorded play / 記録された手順で勝つチャレンジ

Every graded challenge ships a winning play, and the tests replay all 748. A server can do the same to check that a client really won, with no screen: start the level, make the recorded moves, and read the phase.

難しさ順のチャレンジにはすべて勝利の手順が付いていて、テストは748すべてを再生します。サーバーも同じ方法で、画面なしでクライアントが本当に勝ったかを確かめられます。レベルを始め、記録された手を指して、状態（phase）を読みます。

```ts
import { advanceTicks, applyAction, createLevel, levelManifest, statusOf } from "@johnmorrisdotca/houseki/falling-triplets";

const challenge = levelManifest[0]!;
console.log(challenge.number, challenge.title.en, "/", challenge.title.ja, `(${challenge.marks} of 5 marks)`);

let state = createLevel(1);
for (const move of challenge.witness) {
  while (state.active!.x < move.x) state = applyAction(state, { kind: "right" }).state;
  while (state.active!.x > move.x) state = applyAction(state, { kind: "left" }).state;
  state = applyAction(state, { kind: "hard-drop" }).state;
  state = advanceTicks(state, 200).state;                 // let it land and clear
}
console.log(statusOf(state));
```

```text
1 Diagonal Thread 7 / 斜めの糸 7 (1 of 5 marks)
{ phase: 'won', score: 72, maxChain: 1 }
```

### Gem Swap: moves, hints and tools / ジェムスワップ：手、ヒント、道具

A swap is `{ kind: "swap", from, to }` by cell number, a hint is an action of its own, and a game that has used one is marked assisted. Stored tools are actions too.

交換はマス番号を使った `{ kind: "swap", from, to }` です。ヒントはそれ自体が1つの操作で、使ったゲームは補助ありと記録されます。ためた道具も操作です。

```ts
import { advanceTicks, applyAction, createGame, hintGame, legalActions, statusOf } from "@johnmorrisdotca/houseki/gem-swap";

const game = createGame({ seed: "x" });
console.log(legalActions(game).length, "swaps; the first is", legalActions(game)[0]);
const moved = advanceTicks(applyAction(game, { kind: "swap", from: 0, to: 1 }).state, 200).state;
console.log("score", moved.score, "after", moved.moves, "move; phase", moved.phase);

const hinted = hintGame(game).state;
console.log("hint used, so the game is marked assisted:", statusOf(hinted).assisted);

const withTools = createGame({ seed: "x", tools: true });
console.log(withTools.inventory, legalActions(withTools).filter((action) => action.kind === "select-tool").length, "tools to choose");
```

```text
17 swaps; the first is { kind: 'swap', from: 0, to: 1 }
score 90 after 1 move; phase ready
hint used, so the game is marked assisted: true
{ bomb: 1, 'row-clear': 1, 'colour-clear': 1 } 3 tools to choose
```

### Save a game and read it back / ゲームを保存して読み直す

A game is its settings and the actions taken, so a save is that list as text, and reading it plays the actions again. A save that does not match its own record, or is not a save, is refused: `decodeGame` throws, so a server can catch it and say the save is bad.

ゲームは設定と行った操作なので、保存はその一覧の文字列で、読み込むと操作をもう一度実行します。記録と合わない保存や、保存ではない文字列は受け付けません。`decodeGame` が例外を投げるので、サーバーはそれを受けて保存データが不正だと伝えられます。

```ts
import { advanceTicks, applyAction, createGame, decodeGame, encodeGame } from "@johnmorrisdotca/houseki/falling-triplets";

let game = createGame({ mode: "relaxed", seed: "first-game" });
game = applyAction(game, { kind: "cycle-forward" }).state;
game = advanceTicks(applyAction(game, { kind: "place" }).state, 22).state;

const saved = encodeGame(game);
console.log(saved.length > 1000, decodeGame(saved)?.score === game.score);
for (const bad of ["not a save", saved.replace("first-game", "another")]) {
  try {
    decodeGame(bad);
  } catch (error) {
    console.log("refused:", (error as Error).message);
  }
}
```

```text
true true
refused: Unexpected token 'o', "not a save" is not valid JSON
refused: Save checkpoint does not match its action recording
```

### Daily: the same board for everyone on a date / 毎日のチャレンジ：同じ日は誰でも同じ盤

A Daily game takes the date from the host, in UTC, as its seed, and the queue of pieces comes from the date alone.

毎日のチャレンジは、UTC の日付をページ側から受け取ってシードにします。駒の順番は日付だけで決まります。

```ts
import { createGame } from "@johnmorrisdotca/houseki/falling-triplets";

const today = createGame({ mode: "daily", seed: "2026-10-06" });
const again = createGame({ mode: "daily", seed: "2026-10-06" });
const tomorrow = createGame({ mode: "daily", seed: "2026-10-07" });
console.log(JSON.stringify(today.next) === JSON.stringify(again.next), JSON.stringify(today.next) === JSON.stringify(tomorrow.next));
```

```text
true false
```

### Find a challenge by kind / 種類でチャレンジを探す

`@johnmorrisdotca/houseki/catalogue` lists all 748 challenges with tags for the game, the pieces, the goal, the difficulty and the rules, and searches them in English or Japanese. It reads every campaign, so it costs about as much to load as the main entry. Falling Triplets challenges are not tagged `no-timer`: their pieces fall as ticks advance.

`@johnmorrisdotca/houseki/catalogue` は、748のチャレンジすべてに、ゲーム、駒、目標、難しさ、ルールのタグを付けた一覧で、日本語でも英語でも探せます。すべてのキャンペーンを読み込むので、読み込みの大きさはメインのエントリーと同じくらいです。三つの宝石のチャレンジは時間がたつと宝石が落ちるので、「時間制限なし」のタグは付きません。

```ts
import { challengeFacets, findChallenges } from "@johnmorrisdotca/houseki/catalogue";

console.log(findChallenges("磁石パズル").length, findChallenges("no falling clock").length);
console.log(findChallenges("連鎖", { campaign: "shizen" })[0]!.title.ja);
console.log(challengeFacets("", { tag: "hard" }).total);
```

A bot, Stone Collapse and a page played with the keyboard are in [more-examples.md](docs/guides/more-examples.md).

ボット、ストーンコラプス、キーボードで遊ぶページの例は次のガイドにあります：[日本語版](docs/guides/ja/more-examples.md)。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [getting-started](docs/guides/getting-started.md) · [日本語](docs/guides/ja/getting-started.md) | Start a seeded run<br>シードを使って始める |
| [using-engines](docs/guides/using-engines.md) · [日本語](docs/guides/ja/using-engines.md) | Import paths and the calls every engine shares<br>読み込み先と、どのエンジンにも共通の呼び出し |
| [falling-games](docs/guides/falling-games.md) · [日本語](docs/guides/ja/falling-games.md) | Drive falling gems<br>落ちる宝石の操作 |
| [full-board-games](docs/guides/full-board-games.md) · [日本語](docs/guides/ja/full-board-games.md) | Play full-board games<br>盤面いっぱいのゲーム |
| [magnetic-blocks](docs/guides/magnetic-blocks.md) · [日本語](docs/guides/ja/magnetic-blocks.md) | Magnetic floors<br>磁石の床 |
| [nature-and-weather](docs/guides/nature-and-weather.md) · [日本語](docs/guides/ja/nature-and-weather.md) | Preview nature and weather<br>自然と天候の予告 |
| [campaigns-and-lessons](docs/guides/campaigns-and-lessons.md) · [日本語](docs/guides/ja/campaigns-and-lessons.md) | Open campaigns and lessons<br>キャンペーンとレッスン |
| [additional-campaigns](docs/guides/additional-campaigns.md) · [日本語](docs/guides/ja/additional-campaigns.md) | Magnetic Blocks, Shizen and Arashi<br>磁石ブロック、自然、嵐 |
| [saving-replays](docs/guides/saving-replays.md) · [日本語](docs/guides/ja/saving-replays.md) | Save and replay a game<br>ゲームの保存と再生 |
| [host-ui](docs/guides/host-ui.md) · [日本語](docs/guides/ja/host-ui.md) | Build a host UI<br>画面を作る |
| [html-and-cdn](docs/guides/html-and-cdn.md) · [日本語](docs/guides/ja/html-and-cdn.md) | A script tag from a CDN<br>CDN のスクリプトタグ |
| [embed-in-an-iframe](docs/guides/embed-in-an-iframe.md) · [日本語](docs/guides/ja/embed-in-an-iframe.md) | Embed in an iframe<br>iframe で埋め込む |
| [bundlers](docs/guides/bundlers.md) · [日本語](docs/guides/ja/bundlers.md) | Vite and webpack<br>Vite と webpack |
| [typescript-and-node](docs/guides/typescript-and-node.md) · [日本語](docs/guides/ja/typescript-and-node.md) | TypeScript and Node<br>TypeScript と Node |
| [frameworks](docs/guides/frameworks.md) · [日本語](docs/guides/ja/frameworks.md) | React, Vue, Svelte and Angular<br>React、Vue、Svelte、Angular |
| [more-examples](docs/guides/more-examples.md) · [日本語](docs/guides/ja/more-examples.md) | A bot, Stone Collapse and a keyboard page<br>ボット、ストーンコラプス、キーボード操作のページ |
| [reference](docs/guides/reference.md) · [日本語](docs/guides/ja/reference.md) | Entry points, calls, theming and limits<br>エントリーポイント、呼び出し、見た目、制限 |
| [accessibility](docs/guides/accessibility.md) · [日本語](docs/guides/ja/accessibility.md) | What the demo does for accessibility<br>デモのアクセシビリティ |
| [architecture](docs/guides/architecture.md) · [日本語](docs/guides/ja/architecture.md) | Architecture and determinism<br>構成と決定性 |
| [development](docs/guides/development.md) · [日本語](docs/guides/ja/development.md) | Checks and screenshot baselines<br>確認コマンドと基準画像 |
| [troubleshooting](docs/guides/troubleshooting.md) · [日本語](docs/guides/ja/troubleshooting.md) | Troubleshooting and FAQ<br>困ったときと、よくある質問 |
| [upgrading](docs/guides/upgrading.md) · [日本語](docs/guides/ja/upgrading.md) | Upgrading and migration<br>バージョンの移行 |

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/houseki/docs/) has paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/houseki/api.html) retains existing export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/houseki/docs/)には、英語と日本語が対になったガイド、サイト内検索、確認済みの例があります。[API の索引](https://johnmorrisdotca.github.io/houseki/api.html)は、これまでのエクスポートのアンカーを残しています。

Every export of every entry point is in the [API reference](https://johnmorrisdotca.github.io/houseki/api.html), made from the source when the demo is built, with each signature and doc comment. A test fails when a public export has no doc comment.

すべてのエントリーポイントの全エクスポートは [API リファレンス](https://johnmorrisdotca.github.io/houseki/api.html)にあります。デモをビルドするときにソースから作り、シグネチャとドキュメントコメントが付きます。公開するエクスポートにドキュメントコメントがないと、テストが失敗します。

Every entry point and the calls to learn first are in [reference.md](docs/guides/reference.md#entry-points).

すべてのエントリーポイントと、最初に覚える呼び出しは次のガイドにあります：[日本語版](docs/guides/ja/reference.md#エントリーポイント)。

## Theming / 見た目の変更

The engines draw nothing. How the demo takes its colours is in [reference.md](docs/guides/reference.md#theming).

エンジンは何も描きません。デモの色の決め方は次のガイドにあります：[日本語版](docs/guides/ja/reference.md#見た目の変更)。

## Limits / 制限

Colours, board sizes, saves and tools each have a limit, listed in [reference.md](docs/guides/reference.md#limits).

色の数、盤の大きさ、保存、道具の制限は次のガイドにあります：[日本語版](docs/guides/ja/reference.md#制限)。

## Accessibility / アクセシビリティ

The engines draw nothing, so what they can do is give a player the facts it needs; what a person hears and presses is the player's. The demo's players are the worked example, and what follows is what they do and what they do not yet.

エンジンは何も描かないので、できるのはプレイヤーに必要な情報を渡すことです。何が聞こえ、何を押すかは、プレイヤー（画面側）が決めます。デモのプレイヤーが実際の例で、以下はそれがしていることと、まだしていないことです。

Symbols, keys, the spoken status line, reduced motion and what is not yet done are in [accessibility.md](docs/guides/accessibility.md).

記号、キー操作、読み上げる状態の行、動きを減らす設定、まだしていないことは次のガイドにあります：[日本語版](docs/guides/ja/accessibility.md)。

## Browser support / 対応ブラウザ

The engines run wherever JavaScript does: Node 22 or later, and current Chrome, Edge, Firefox and Safari. The demo's tests run in Chromium and WebKit, at a phone's width and a desk's.

エンジンは JavaScript が動くところならどこでも動きます。Node 22 以降と、現在の Chrome、Edge、Firefox、Safari です。デモのテストは Chromium と WebKit で、スマートフォンとパソコンの幅で実行します。

## Languages / 言語

The demo is in English and Japanese: every lesson and challenge title, button, status line and the family's header and footer. The Japanese has not yet been read by a native reader: corrections are welcome as a *Fix a translation* issue.

デモは英語と日本語です。すべてのレッスンとチャレンジの題名、ボタン、状態の行、ファミリー共通のヘッダーとフッターが対象です。日本語はまだ母語話者が読んでいません。*Fix a translation* の issue で修正を歓迎します。

## Roadmap / 今後の予定

Physical-device feel testing, a fluent Japanese review and human difficulty review of the campaigns are next, and new techniques for later campaigns. [docs/COVERAGE.md](docs/COVERAGE.md) says what is verified by tests and what is not. Nothing here is promised for a date.

次は、実機での操作感の確認、日本語が得意な人による見直し、キャンペーンの難しさの人による見直し、そして後のキャンペーン向けの新しい仕組みです。テストで確かめていることと、そうでないことは [docs/COVERAGE.md](docs/COVERAGE.md) にあります。どれも時期は約束していません。

## Architecture / 構成

The [architecture guide](docs/guides/architecture.md) preserves the complete source tree and design explanation. Each native engine keeps its own types, immutable transitions, content and replay boundary.

[構成ガイド](docs/guides/ja/architecture.md)には、ソースの全体の一覧と設計の説明を残しています。型、状態を書き換えない切り替え、内容、再生の扱いは、エンジンごとに分かれています。

<a name="the-name"></a>

## The name / 名前

Houseki (宝石) is Japanese for a gem or precious stone: the pieces of these games are cut and polished, and the games are small.

Houseki（宝石、ほうせき）は、日本語で宝石や貴石を意味します。このゲームの駒はカットして磨いた石で、ゲームは小さなものです。

## Where it comes from / 由来

Match games are an old family and their rules are common property. These five are original: the rules are written out in the design pack in our own words, every board is generated and checked by the repository's own scripts, and the pictures are drawn in code. No art, sound or level comes from another game.

そろえて消すゲームは古くからある仲間で、そのルールはみんなのものです。この5つはオリジナルです。ルールは設計資料に自分たちの言葉で書き、盤はすべてこのリポジトリのスクリプトで作って確かめ、絵はコードで描いています。ほかのゲームの絵、音、レベルは使っていません。

### Used by / 使っているサイト

Using Houseki in something? Open an *Add my project* issue and we will add you.

Houseki を何かに使っていますか？ *Add my project* の issue を開いていただければ、ここに追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Houseki is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Houseki は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Houseki.** All the demos share one header and footer and link to each other.

**このパッケージは Houseki です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

Biome checks formatting and lint, and TypeScript checks types in strict mode. Vitest measures V8 coverage of the built engines. Playwright checks browser interactions, compares screenshots for all six games, and runs axe on the demo and documentation entry pages.

Biome で書式とコードを検査し、TypeScript の厳格モードで型を検査します。Vitest でビルド済みエンジンの V8 カバレッジを測定します。Playwright でブラウザー操作と6ゲームの画面を確認し、デモとドキュメントの入口を axe で検査します。

`pnpm test:usage` packs the package as npm would and runs every example in `examples/`: a script tag, an iframe, Node, TypeScript, Vite, webpack, React, Vue, Svelte and Angular.

`pnpm test:usage` は、npm に公開するときと同じようにパッケージをまとめて、`examples/` のすべての例（スクリプトタグ、iframe、Node、TypeScript、Vite、webpack、React、Vue、Svelte、Angular）を実行します。

The commands, and how to update the screenshot baselines, are in [development.md](docs/guides/development.md).

コマンドと、スクリーンショットの基準画像の更新方法は次のガイドにあります：[日本語版](docs/guides/ja/development.md)。

## Contributing / 開発への参加

Ideas, bug reports and pull requests are welcome in the [issues](https://github.com/johnmorrisdotca/houseki/issues). See [CONTRIBUTING.md](./CONTRIBUTING.md).

アイデア、不具合の報告、プルリクエストは [issues](https://github.com/johnmorrisdotca/houseki/issues) で受け付けています。[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。

## Changes / 変更

Every release is written up in [CHANGELOG.md](./CHANGELOG.md).

すべてのリリースは [CHANGELOG.md](./CHANGELOG.md) に記録しています。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The code, the boards and the words are all the package's own. Report vulnerabilities through [SECURITY.md](./SECURITY.md).

[MIT](./LICENSE) © John Morris。コード、盤、言葉はすべてこのパッケージ独自のものです。脆弱性は [SECURITY.md](./SECURITY.md) に従って報告してください。
