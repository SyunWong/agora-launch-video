# line-morph-toggle (切换时间段折线变形)

Switching timeframe morphs the line into the new shape while the tab pill slides.

- **Status:** Recommended
- **Suits:** Comparing two periods.

## Breakdown

- Morph 0.48 s ease-in-out, back after 0.5 s
- Tab pill slides with it; value ticks
- Loop 2 s

## Code

`demo.html` (1920x1080, loop 2.0 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['line-morph-toggle'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
