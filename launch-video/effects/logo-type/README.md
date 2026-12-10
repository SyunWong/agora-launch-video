# logo-type (光晕下打出品牌名)

The logo is revealed in steps like typing, in white, then turns Agora blue.

- **Status:** Recommended
- **Suits:** End card logo.
- **Not for:** Anything with a glow (aura is banned).

## Breakdown

- 5 steps 0.165 s apart (clip-path)
- Colour change white→blue over 0.2 s, 0.85 s in
- Loop 2.67 s

## Code

`demo.html` (1920x1080, loop 2.67 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['logo-type'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
