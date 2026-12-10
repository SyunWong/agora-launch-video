# logo-giant-word (标志升起加巨字落定)

The logo rises through a mask and lifts away; a giant word rushes in from the right and shrinks to fit; the logo returns large and settles.

- **Status:** Recommended
- **Suits:** Openings and section breaks.
- **Not for:** Frames that already carry the fixed top-left logo (one logo per frame).

## Breakdown

- Rise: 0.2 s through a mask, ease-out; slow 30 px drift; lift out 0.17 s, ease-in
- Giant word: enters from x 1920 at 420 px, slides 1.0 s ease-out while scaling 1→0.5
- Logo return: 1.6→1 over 0.35 s, ease-out
- Loop 4.4 s

## Code

`demo.html` (1920x1080, loop 4.4 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['logo-giant-word'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
