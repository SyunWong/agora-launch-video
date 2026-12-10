# streamed-table (流式回答加表格)

An answer streams in, then a table of issues and a plan fill row by row and scroll up.

- **Status:** Recommended
- **Suits:** Showing an agent’s structured output.

## Breakdown

- Characters ~0.012 s apart, rows in order
- Scroll 300 px at 2.4 s
- Fade 0.4 s; loop 6.2 s (looser than the reference)

## Code

`demo.html` (1920x1080, loop 6.2 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['streamed-table'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
