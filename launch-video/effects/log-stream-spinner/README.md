# log-stream-spinner (转圈加日志滚动)

Rows of chips stream past, a spinner lands, then a log streams upward with one line highlighted before it fades.

- **Status:** Recommended
- **Suits:** CLI or agent runs with a result.

## Breakdown

- Chip rows scroll ~900 px/s, part 0.4 s
- Spinner slides 320 px in 0.4 s
- Log scrolls 520 px over 2.1 s, mono; key line on #A0FAFF

## Code

`demo.html` (1920x1080, loop 4.73 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['log-stream-spinner'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
