# tile-wave-recolor (图墙变色波)

A recolour wave runs across a wall of tiles, then the wall dims and search chips rise.

- **Status:** Recommended
- **Suits:** Indexing or tagging a library.

## Breakdown

- Wave crosses in 1.2 s
- Dim to 35%; chips 0.15 s apart, 0.3 s ease-out
- Loop 2.97 s

## Code

`demo.html` (1920x1080, loop 2.97 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['tile-wave-recolor'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
