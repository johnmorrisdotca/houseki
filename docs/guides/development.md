---
title: "Developing the package"
section: how-to
order: 9
description: "The checks, the commands and the screenshot baselines."
---

## Development

Biome checks formatting and lint, and TypeScript checks types in strict mode. Vitest measures V8 coverage of the built engines. Playwright checks browser interactions, compares screenshots for all six games, and runs axe on the demo and documentation entry pages.

```sh
pnpm install
pnpm check              # Biome, types, build, coverage floor, package, line and size checks
pnpm lint               # check formatting and lint with Biome
pnpm format             # format and apply safe Biome fixes
pnpm test:coverage      # test the built engines and write the report to coverage/
pnpm test:package       # pack it as npm does, install it in an empty project, import every entry
pnpm exec playwright install chromium webkit # install the browsers for local tests
HOUSEKI_TEST_PORT=8576 pnpm test:demo # run Playwright interactions, screenshots and axe
pnpm site               # build the native demo into site/
pnpm docs:site          # build the demo, guides, API pages, search and llms files
pnpm docs:check         # check public documentation and run its examples
pnpm size --write       # refresh the measured bundle size and README badge
pnpm test:readme        # run every example in this README against the built package
pnpm screenshots:readme # take the README's pictures from the built demo, in light and dark
```

The screenshot baselines use the Linux x64 Playwright image pinned in CI. To update them inside that image, run `HOUSEKI_TEST_PORT=8576 pnpm test:demo --project=chromium-desk e2e/quality.demo.mjs --update-snapshots=all`.
