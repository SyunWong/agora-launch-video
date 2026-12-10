# blur-swap (重模糊换场)

Two scenes swap through a heavy blur.

- **Status:** Recommended
- **Suits:** Mood changes.

## Breakdown

- Blur 30→0 over 0.25 s
- Loop 4.6 s

## Code

`demo.html` (1920x1080, loop 4.6 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['blur-swap'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
