# chart-dolly-panel (沿图表平移加侧栏)

The camera dollies along a long chart, pulls back to show it whole, and a settings panel slides in from the right.

- **Status:** Recommended
- **Suits:** Long histories, then a control panel.

## Breakdown

- Dolly 1700 px over 1.6 s ease-in-out
- Pull back to 0.55 over 0.4 s
- Panel slides 600 px in 0.4 s, out 0.3 s; loop 4.07 s

## Code

`demo.html` (1920x1080, loop 4.07 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['chart-dolly-panel'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
