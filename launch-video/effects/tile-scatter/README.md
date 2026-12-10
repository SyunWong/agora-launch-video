# tile-scatter (散落拼贴)

A collage of tiles pops in one by one, floats gently, then clears together.

- **Status:** Recommended
- **Suits:** Showing breadth (many scenarios, integrations).
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Tiles 0.1 s apart, scale 0.88→1, blur 8→0, 0.35 s
- Float ±6 px
- Clear together 0.16 s; loop 3.33 s

## Code

`demo.html` (1920x1080, loop 3.33 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['tile-scatter'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
