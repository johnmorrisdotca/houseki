---
title: "Embed in an iframe"
section: how-to
order: 13
description: "Put one of the games in any page with an iframe."
---

The embed page shows one game and its buttons. `game` is `triplets`, `chains`, `gem-swap`, `stone-collapse`, `blocks` or `tsumiki`, and `lang` is `en` or `ja`. The demo's "Put it in your page" writes this code with the height each game needs.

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
