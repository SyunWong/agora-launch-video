# caret-type (光标大字打字)

A small line with a caret clears, a big word types, then the small line types back.

- **Status:** Not recommended (kept for reference)
- **Suits:** —
- **Not for:** Our look: typing outside an input is banned. Use the existing input-typing effect instead.

## Breakdown

- Big word 0.17 s per letter, caret 8 px #A0FAFF
- Small line 0.06 s per letter; caret blinks at 1.5 Hz
- Loop 3.17 s

## Code

`demo.html` (1920x1080, loop 3.17 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['caret-type'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
