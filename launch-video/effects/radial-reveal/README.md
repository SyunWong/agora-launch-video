# radial-reveal (由内向外展开)

From a centre node, icons appear by distance, nearest first.

- **Status:** Recommended
- **Suits:** One agent reaching many places.

## Breakdown

- Reveal radius grows over 0.7 s ease-out, icons back-ease
- Node pulses and moves; loop 3.25 s

## Code

`demo.html` (1920x1080, loop 3.25 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['radial-reveal'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
