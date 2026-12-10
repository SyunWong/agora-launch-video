# page-rise-over (页面升过场景)

A page rises over a scene, pushes in, then fades back to the scene.

- **Status:** Recommended
- **Suits:** Landing page reveals.

## Breakdown

- Rise 0.5 s ease-out, scale 0.92→1
- Push 1→1.25; fade 0.3 s; loop 5.3 s

## Code

`demo.html` (1920x1080, loop 5.3 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['page-rise-over'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
