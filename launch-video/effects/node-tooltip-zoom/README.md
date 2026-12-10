# node-tooltip-zoom (节点弹提示再推进)

A node opens a tooltip that fills with a note, then the camera dives into the node and back out.

- **Status:** Recommended
- **Suits:** Explaining one detail, then moving on.

## Breakdown

- Tooltip grows 0.45 s, then extends 0.6 s
- Note types 0.03 s per character
- Dive to 8× over 0.5 s, back 0.45 s; loop 4.35 s

## Code

`demo.html` (1920x1080, loop 4.35 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['node-tooltip-zoom'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
