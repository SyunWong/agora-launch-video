# stroke-from-dot (落点拉出笔画)

Dot falls 0.4 s ease-in.

- **Status:** Recommended
- **Suits:** A hand-drawn or "made by people" moment; signing off a line.

## Breakdown

- Dot falls 0.4 s ease-in
- Stroke draws from the dot 0.6 s ease-out while the base line grows from the centre
- Hold, then the stroke erases from its start 0.55 s and the line shrinks back to a dot
- Loop 2.4 s

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['stroke-from-dot'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
