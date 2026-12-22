---
title: "追加のキャンペーン"
section: how-to
order: 6
description: "磁石ブロック、自然、嵐の128問ずつの固定パズルです。"
---

## 追加のキャンペーン

```ts
import { createShizenLevel, createArashiLevel } from "@johnmorrisdotca/houseki/colour-chains";
import { createLevel } from "@johnmorrisdotca/houseki/magnetic-blocks";

const magneticStones = createShizenLevel(1);
const weather = createArashiLevel(1);
const bondedSquares = createLevel(1);
```

この3つのキャンペーンには、それぞれ128の固定パズルがあります。入門32、やさしい32、中級32、難しい24、上級8です。選んだパズルはすべて、測った根拠をもとに1から100の整数で難しさを付け直し、その区分の中で順に並べています。固定の ID、2か国語の題名、目標、難しさの印、確認済みの勝利の手順は、一覧（manifest）にあります。色の連鎖のデモで「自然」か「嵐」を選ぶか、磁石ブロックでチャレンジを選びます。キャンペーンは駒の数が決まっていて、落下の時計はありません。目標と進み具合は盤の横に出ます。固定のルールは見えたままで、結果からはもう一度遊ぶか次のチャレンジに進めます。[キャンペーンの取り決め](../../design/CAMPAIGN-EXTENSIONS.md)をご覧ください。これから作るキャンペーンを測り、見直し、良くする方法は、[見直しの手順](../../design/CAMPAIGN-REVIEW-WORKFLOW.md)と[設計用のワークシート](../../design/CAMPAIGN-DESIGN-TEMPLATE.md)で説明しています。

## 後から加わった3つのキャンペーン

磁石ブロック、自然、嵐には、それぞれやさしい順に並んだ128の固定パズルがあり、固定の ID、2か国語の題名、目標、確認済みの勝利の手順が付いています。キャンペーンは駒の数が決まっていて、落下の時計はありません。

```ts
import { createArashiLevel, createShizenLevel, arashiLevelManifest, shizenLevelManifest } from "@johnmorrisdotca/houseki/colour-chains";
import { createLevel, levelManifest } from "@johnmorrisdotca/houseki/magnetic-blocks";

console.log(levelManifest.length, shizenLevelManifest.length, arashiLevelManifest.length);
console.log(levelManifest[0]!.title.en, "|", shizenLevelManifest[0]!.title.ja, "|", arashiLevelManifest[0]!.title.en);
console.log(createLevel(1).phase, createShizenLevel(1).settings.goal, createArashiLevel(1).settings.weather);
```

```text
128 128 128
Open landing 001 | 青いガイドでリバウンド | Leave space above the target
falling { kind: 'clear-targets', targetIds: [ 1, 2, 3 ] } frequent
```
