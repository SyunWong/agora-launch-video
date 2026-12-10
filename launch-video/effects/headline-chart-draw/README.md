# headline-chart-draw (标题加折线描绘)

The camera pushes into a chart panel while the line draws with a travelling dot, pulls back, then the headline gathers word by word.

- **Status:** Recommended
- **Suits:** A growth claim with its chart.

## Breakdown

- Push 1→1.5 over 0.3 s ease-in-out, back over 0.4 s
- Line draws over 1.35 s; dot rides the tip
- Headline: word-gather, 0.12 s apart; loop 3.05 s

## Code

`demo.html` (1920x1080, loop 3.05 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['headline-chart-draw'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
