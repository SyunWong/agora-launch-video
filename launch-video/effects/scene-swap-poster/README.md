# scene-swap-poster (两个场景硬切)

Hard cut every 2.95 s; each scene pushes in slowly.

- **Status:** Recommended
- **Suits:** Two settings for the same product.

## Breakdown

- Hard cut every 2.95 s; each scene pushes in slowly
- Loop 5.9 s

## Code

`demo.html` (1920x1080, loop 5.9 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['scene-swap-poster'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
