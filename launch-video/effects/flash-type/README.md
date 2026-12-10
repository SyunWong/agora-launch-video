# flash-type (闪色打字)

A word types while the ground hard-cuts between tones on every letter, then settles.

- **Status:** Not recommended (kept for reference)
- **Suits:** A brand or product word reveal.
- **Not for:** Our look: the reference flashes through gradient colour fields; any faithful version is saturated colour blocks (banned).

## Breakdown

- One letter per 0.17 s, ground changes with each letter
- Settles on the plain ground 1.0 s in; loop 2.67 s

## Code

`demo.html` (1920x1080, loop 2.67 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['flash-type'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
