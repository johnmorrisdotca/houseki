---
title: "Entry points, theming and limits"
section: explanation
order: 11
description: "Every entry point, the calls to learn first, the demo colours and the limits."
---

## Entry points

| Import | What it holds |
| --- | --- |
| `@johnmorrisdotca/houseki` | Every engine, grouped by game as `fallingTriplets`, `stoneCollapse`, `colourChains`, `gemSwap`, `nature` and `magneticBlocks` |
| `@johnmorrisdotca/houseki/falling-triplets` | Falling Triplets: 100 challenges, three lessons, saves |
| `@johnmorrisdotca/houseki/colour-chains` | Colour Chains: 50 challenges, three lessons, and the Shizen and Arashi campaigns |
| `@johnmorrisdotca/houseki/stone-collapse` | Stone Collapse: 100 challenges, three lessons, hints, undo and stored tools |
| `@johnmorrisdotca/houseki/gem-swap` | Gem Swap: 50 challenges, three lessons, hints, undo, stored tools and the Black Hole |
| `@johnmorrisdotca/houseki/magnetic-blocks` | Magnetic Blocks: bonded squares, the magnetic floor and its 128 challenges |
| `@johnmorrisdotca/houseki/tsumiki` | Tsumiki: three shapes on an 8×8 board, 64 challenges, three lessons, a Daily and saves |
| `@johnmorrisdotca/houseki/nature` | The deterministic attraction, rebound and environment utilities |
| `@johnmorrisdotca/houseki/catalogue` | All 748 challenges with tags by kind, and `findChallenges` and `challengeFacets` in English and Japanese |

## The calls to learn first

| Call | What it does |
| --- | --- |
| `createGame(options)` and `createLevel(number)` | A free game from a seed, and a graded challenge |
| `applyAction(state, action)` | `{ state, events, accepted }`: the new state, what happened, and whether the action was allowed |
| `advanceTicks(state, n)` | Time passing, as a count of ticks and never the clock |
| `legalActions(state)` | Every action that may be taken now |
| `encodeGame(state)` and `decodeGame(text)` | A save as text, and back; a save that does not check is refused with an error |
| `statusOf(state)` | The phase, score and what a screen needs to say |

## Theming

The engines draw nothing. The demo's players take their colours from the family's stylesheet, `demo/family.css`: custom properties for the page, ink, accent and the felt the board sits on, which follow `prefers-color-scheme`, and five table cloths (green, blue, red, black and wood) chosen in the header. The boards add their own `--board`, `--frame` and `--gem-edge` in `demo/houseki.css`, and a Board material choice (ivory, slate or wood). Gems are told apart by their symbol as well as their colour, so no choice of cloth hides a colour.

## Limits

| What | Limit |
| --- | --- |
| Colours | 4 to 6 |
| Colour Chains | 5 to 16 columns and 12 to 32 visible rows |
| Magnetic Blocks | 4 to 16 columns and 4 to 32 rows; at most 200 pieces in the demo |
| Stone Collapse | presets from 6×8 to 16×10 and 8×32 deep; shaped boards by mask |
| Tsumiki | one board, eight by eight; three shapes in the tray |
| Daily mode | the standard board and colour count only, from a date |
| Saves | a replay of the actions taken, checked when it is decoded; a save that does not match its own record is refused |
| Tools | capped inventory, earned by ordinary clears, and not offered in Daily or in authored challenges |
