# spots-gather (斑点散开再聚拢)

Blob bursts into ~46 spots across the frame, 0.6 s ease-out.

- **Status:** Recommended
- **Suits:** Many inputs becoming one collection (notes, calls, messages).

## Breakdown

- Blob bursts into ~46 spots across the frame, 0.6 s ease-out
- Spots drift, then gather to the centre 1.3 s ease-in-out
- A blob forms again; the mono caption swaps
- Loop 5.2 s

## Code

`demo.html` (1920x1080, loop 5.2 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['spots-gather'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
