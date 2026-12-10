# pill-zoom-through (胶囊放大穿场)

A status pill ticks to done, then grows to fill the frame and carries the cut into the next scene.

- **Status:** Recommended
- **Suits:** Scene changes between steps on a phone.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Grow scale 1→26 over 0.33 s ease-in
- Hold black 0.5 s
- Next phone slides in 0.6 s; pill expands 96→360 px; loop 3.17 s

## Code

`demo.html` (1920x1080, loop 3.17 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['pill-zoom-through'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
