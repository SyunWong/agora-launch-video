# candle-rebuild (K 线重建)

Candles rebuild left to right while small tokens bounce along the top.

- **Status:** Recommended
- **Suits:** Rebuilding or recomputing a series.

## Breakdown

- Candles 0.045 s apart, 0.25 s ease-out, scaleY from the base
- Tokens follow the tip with a bounce
- Loop 3.37 s

## Code

`demo.html` (1920x1080, loop 3.37 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['candle-rebuild'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
