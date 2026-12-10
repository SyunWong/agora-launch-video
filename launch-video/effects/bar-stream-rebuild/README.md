# bar-stream-rebuild (条带流重建)

A page dissolves into streaming bars that rebuild into a new page.

- **Status:** Recommended
- **Suits:** "Regenerating" a document.

## Breakdown

- Bars stream 0.5 s, 0.02 s apart
- New page fades in 0.4 s; loop 5 s

## Code

`demo.html` (1920x1080, loop 5.0 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['bar-stream-rebuild'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
