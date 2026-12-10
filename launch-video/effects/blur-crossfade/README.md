# blur-crossfade (模糊交叉换句)

Phrases swap with a left-to-right blur wipe running through the characters.

- **Status:** Recommended
- **Suits:** Rotating two or three benefit lines in one slot.
- **Not for:** Long sentences.

## Breakdown

- Per character 0.012 s apart
- In: 0.28 s, blur 14→0 px, opacity 0→1, x −10→0, ease-out
- Out: 0.25 s, blur 0→14 px, x 0→10, linear
- Loop 4.5 s with one gap

## Code

`demo.html` (1920x1080, loop 4.5 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['blur-crossfade'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
