# card-to-grid (单卡拉远成网格)

Camera pulls back from one card to a 3 x 3 grid, 0.8 s.

- **Status:** Recommended
- **Suits:** One item, then the whole catalog.

## Breakdown

- Camera pulls back from one card to a 3 x 3 grid, 0.8 s
- Borders flash blue
- Pushes back in
- Loop 5 s

## Code

`demo.html` (1920x1080, loop 5 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['card-to-grid'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
