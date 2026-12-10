# frame-grow-cycle (网格中格放大轮换)

The centre frame of a grid grows in steps, cycling through images.

- **Status:** Recommended
- **Suits:** Rapid montage of scenarios.

## Breakdown

- Each frame 0.55 s, grows 0.3 s ease-out
- Loop 2.2 s

## Code

`demo.html` (1920x1080, loop 2.2 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['frame-grow-cycle'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
