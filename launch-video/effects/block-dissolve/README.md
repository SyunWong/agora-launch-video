# block-dissolve (方块溶解)

The frame breaks into square blocks that clear in a stepped diagonal, revealing the next state.

- **Status:** Not recommended (kept for reference)
- **Suits:** —
- **Not for:** The stepped look reads as pixel-art styling, which brand.md bans.

## Breakdown

- Blocks 120 px, diagonal delay 0.1–0.2 s
- Panel types after the reveal; loop 2.67 s

## Code

`demo.html` (1920x1080, loop 2.67 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['block-dissolve'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
