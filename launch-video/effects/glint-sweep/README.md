# glint-sweep (字面掠光)

A fast solid band of accent colour crosses one word, left to right.

- **Status:** Recommended
- **Suits:** Drawing the eye to one keyword in a still frame.
- **Not for:** Sweeps across the whole frame (banned in brand.md).

## Breakdown

- Every 2.4 s
- Band about 25% of the word wide, crosses in 0.13 s, linear
- Made as a clipped copy of the word, so it stays inside the letters

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['glint-sweep'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
