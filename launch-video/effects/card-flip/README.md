# card-flip (卡片翻面)

A card flips in 3D to show its back while a line types beside it.

- **Status:** Recommended
- **Suits:** Front/back: brand and detail.

## Breakdown

- Flip 0.5 s ease-in-out
- Text 0.04 s per character; loop 2.52 s

## Code

`demo.html` (1920x1080, loop 2.52 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['card-flip'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
