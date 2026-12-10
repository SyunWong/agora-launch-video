# letter-fade-wave (逐字明暗波)

Letters fade up left to right, hold, then fade away left to right.

- **Status:** Captions/subtitles only
- **Suits:** One word.
- **Not for:** Headlines (letter-by-letter reveal).

## Breakdown

- In: 0.07 s apart, 0.4 s each, linear
- Hold 0.5 s; out: 0.06 s apart, 0.35 s each
- Loop 2.17 s

## Code

`demo.html` (1920x1080, loop 2.17 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['letter-fade-wave'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
