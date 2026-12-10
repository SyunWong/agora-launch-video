# pill-word-swap (胶囊换词)

A word inside a pill rotates letter by letter with a blur while a thin ring turns behind it.

- **Status:** Recommended
- **Suits:** Use cases in one slot ("for support / tutoring / sales").

## Breakdown

- Letters 0.05 s apart, 0.25 s, blur 8→0, rise 30 px
- Ring rotates 90°/s; loop 3.95 s

## Code

`demo.html` (1920x1080, loop 3.95 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['pill-word-swap'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
