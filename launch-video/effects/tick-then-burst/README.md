# tick-then-burst (打勾后爆开)

Task cards tick in beside a headline; after a one-frame black beat, icons burst out from the avatar and the headline changes.

- **Status:** Recommended
- **Suits:** From routine to expansion.

## Breakdown

- Cards 0.2 s apart, 0.25 s ease-out
- Black 0.25 s
- Burst 0.4 s ease-out; loop 4.2 s

## Code

`demo.html` (1920x1080, loop 4.2 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['tick-then-burst'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
