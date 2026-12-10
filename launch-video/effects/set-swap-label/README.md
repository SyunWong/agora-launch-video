# set-swap-label (卡组换组加标签)

A whole set of cards swaps while a central label retypes.

- **Status:** Recommended
- **Suits:** Categories of use cases.

## Breakdown

- Sets 1.4 s each; fade/rise 0.2 s
- Label 0.03 s per character

## Code

`demo.html` (1920x1080, loop 5.6 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['set-swap-label'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
