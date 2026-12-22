---
title: "パッケージの開発"
section: how-to
order: 9
description: "確認の仕組み、コマンド、基準画像です。"
---

## 開発

Biome で書式とコードを検査し、TypeScript の厳格モードで型を検査します。Vitest でビルド済みエンジンの V8 カバレッジを測定します。Playwright でブラウザー操作と6ゲームの画面を確認し、デモとドキュメントの入口を axe で検査します。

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

スクリーンショットの基準画像は、CI で固定している Linux x64 の Playwright イメージで撮ります。そのイメージの中で更新するには `HOUSEKI_TEST_PORT=8576 pnpm test:demo --project=chromium-desk e2e/quality.demo.mjs --update-snapshots=all` を実行します。
