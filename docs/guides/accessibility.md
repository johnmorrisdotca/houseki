---
title: "Accessibility"
section: explanation
order: 11
description: "What the demo players do for accessibility, and what they do not yet do."
---

## Accessibility

The engines draw nothing, so what they can do is give a player the facts it needs; what a person hears and presses is the player's. The demo's players are the worked example, and what follows is what they do and what they do not yet.

- **Colour is never alone.** Every colour has its own permanent symbol on the gem (circle, square, triangle, diamond, cross and a sixth), kept under selection and flashes, so no choice of cloth or board material hides a colour. Special gems add their marks around the symbol and do not replace it.
- **The keyboard and the keypad play every game.** Falling games: ← → move, ↑ rotate, Z and X reverse and cycle, ↓ soft drop, Space place or drop, Escape pause, and the keypad's 4, 6, 7, 9, 5 and 2 for the same. The full-board games are a `grid` with one tab stop: Tab reaches it, the arrow keys move between gems, and Enter or Space chooses one. Every on-screen button is also at least 44 pixels high.
- **A status line that is spoken.** What to do next and what happened ("Place the triplet", "Choose a gem or a tool.", the result of a challenge) is in an `aria-live="polite"` line, and the goal's progress is a labelled `progress` element with its minimum, maximum and value, so a screen reader hears meaningful thresholds and the result and not every animation frame.
- **Reduced motion is respected.** An Animation setting is on by default, a Reduce motion choice turns every movement off, and the system's `prefers-reduced-motion` stills them even when Animation is on: the final cells are drawn at once and nothing about timing or the rules changes.
- **Nothing is timed against you in Relaxed play**, and the only challenges with a falling clock are those of Falling Triplets.
- **Light and dark** follow the device, and every word of the demo is in English and Japanese.
- **Accessibility checks.** The demo and documentation entry pages have automated axe scans, including text contrast. The falling games expose the well as one board image, so screen readers do not announce each gem’s position. The full-board games name individual cells. The Japanese still needs a native reader’s review (see [Languages](../../README.md#languages--言語)).
