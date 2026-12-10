# chart-to-dot-morph (图表收成圆点)

A phone screen collapses into a single dot; the dot pulls out a line that becomes the chart, and the screen rebuilds around it.

- **Status:** Recommended
- **Suits:** A metric becoming the focus, then returning to context.

## Breakdown

- Collapse 0.4 s ease-in-out to a dot
- Line draws 0.65 s from the dot
- Screen scales 1.15→1 and fades in 0.45 s; loop 2.54 s

## Code

`demo.html` (1920x1080, loop 2.54 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['chart-to-dot-morph'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
