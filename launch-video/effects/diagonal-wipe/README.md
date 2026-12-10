# diagonal-wipe (斜切换色)

A solid slanted panel wipes across a centred word and back.

- **Status:** Recommended
- **Suits:** Fast scene changes on a beat.

## Breakdown

- Wipe in 0.48 s ease-in-out, out 0.48 s
- Loop 2.4 s

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['diagonal-wipe'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
