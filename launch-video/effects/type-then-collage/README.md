# type-then-collage (打字后拼贴入场)

A sentence types with a caret, then cut-out cards fly in from the four corners.

- **Status:** Recommended
- **Suits:** A summary or result shot (transcript, chart, agent, live tag).
- **Not for:** Sparse scenes: it needs four real pieces.

## Breakdown

- Characters 0.05 s apart, caret #A0FAFF
- Cards arrive 0.17–0.34 s apart from off-frame corners, 0.32 s back-ease
- Hard cut, loop 4.17 s

## Code

`demo.html` (1920x1080, loop 4.17 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['type-then-collage'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
