# pan-scenes (横摇换场景)

The camera pans between scenes, each with a label.

- **Status:** Recommended
- **Suits:** Walking through stages or rooms.

## Breakdown

- Pans 0.7–1.0 s ease-in-out, holds between
- Loop 4.7 s

## Code

`demo.html` (1920x1080, loop 4.7 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['pan-scenes'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
