# shape-morph-cycle (形状轮换变形)

Circle → rounded square → drop → circle, 0.8 s per shape.

- **Status:** Recommended
- **Suits:** One container that changes role (agent, tool, result).

## Breakdown

- Circle → rounded square → drop → circle, 0.8 s per shape
- Each morph 0.35 s ease-in-out with a small squash
- Colour moves with the shape
- Loop 3.2 s

## Code

`demo.html` (1920x1080, loop 3.2 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['shape-morph-cycle'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
