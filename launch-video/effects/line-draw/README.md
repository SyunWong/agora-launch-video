# line-draw (折线描绘)

A line chart draws left to right, the area fills, the end point pops; it fades and redraws.

- **Status:** Recommended
- **Suits:** Trends.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Stroke draws over 0.95 s ease-in-out
- Area fades in 0.4 s; end dot back-ease 0.2 s (no glow)
- Fade 0.32 s; loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['line-draw'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
