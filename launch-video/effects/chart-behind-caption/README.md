# chart-behind-caption (字幕后长柱)

Bars grow behind a short caption, then drop away.

- **Status:** Recommended
- **Suits:** A caption that sits on its data.

## Breakdown

- Bars 0.04 s apart, 0.5 s ease-out
- Caption scales 0.7→1 in 0.3 s
- Out 0.3 s; loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['chart-behind-caption'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
