# click-to-cards (点击进卡片)

The cursor clicks into a scene, the camera pushes in and cuts to a row of cards.

- **Status:** Recommended
- **Suits:** Choosing from options.

## Breakdown

- Push 0.3 s; cut; cards 1.3→1 in 0.3 s
- Loop 3.05 s

## Code

`demo.html` (1920x1080, loop 3.05 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['click-to-cards'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
