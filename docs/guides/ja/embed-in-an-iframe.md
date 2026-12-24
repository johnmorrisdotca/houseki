---
title: "iframe で埋め込む"
section: how-to
order: 13
description: "iframe を使って、ゲームを好きなページに置きます。"
---

埋め込みページには、ゲーム1つとそのボタンが表示されます。`game` は `triplets`、`chains`、`gem-swap`、`stone-collapse`、`blocks`、`tsumiki` のいずれか、`lang` は `en` か `ja` です。デモの「自分のページに入れる」では、ゲームごとの高さを入れたコードをコピーできます。

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Houseki in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/houseki/embed.html?game=gem-swap&amp;lang=en"
  title="Houseki"
  width="480"
  height="775"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```
