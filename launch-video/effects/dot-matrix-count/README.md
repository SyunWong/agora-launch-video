# dot-matrix-count (点阵计数)

"Each dot is one call answered"; a grid fills row by row while the count rises, then clears.

- **Status:** Recommended
- **Suits:** Volume claims (calls, messages).

## Breakdown

- Caption 0.25 s
- Grid fills over 0.85 s
- Clears 0.16 s; loop 4.36 s

## Code

`demo.html` (1920x1080, loop 4.36 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['dot-matrix-count'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
