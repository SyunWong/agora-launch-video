# match-cut-typing (跨界面接着打字)

One query keeps typing across hard cuts between different search surfaces.

- **Status:** Recommended
- **Suits:** "Same question, everywhere": web, docs, app.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Characters 0.09 s apart, continuous across cuts
- Cuts at 0.33, 1.33, 4.0 s; loop 4.33 s

## Code

`demo.html` (1920x1080, loop 4.33 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['match-cut-typing'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
