# cluster-to-one (一群收成一个)

Tiles converge and shrink into one blue tile, 0.4 s.

- **Status:** Recommended
- **Suits:** "All your tools together" → one product.

## Breakdown

- Tiles converge and shrink into one blue tile, 0.4 s
- The tile turns 360° in 3D
- The cluster bursts back out with overshoot
- Loop 3.73 s

## Code

`demo.html` (1920x1080, loop 3.73 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['cluster-to-one'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
