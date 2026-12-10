# progress-pill (转圈加进度)

Chips scroll past a spinner while a small progress bar empties and refills.

- **Status:** Recommended
- **Suits:** Waiting on a long task.

## Breakdown

- Bar empties 0.9 s, refills 0.8 s ease-in-out
- Brief cut at 2 s; loop 3.48 s

## Code

`demo.html` (1920x1080, loop 3.48 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['progress-pill'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
