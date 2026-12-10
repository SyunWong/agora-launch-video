# rgb-split (RGB 分离)

A still word glitches for 0.12 s: two coloured copies jump out of register and snap back.

- **Status:** Recommended
- **Suits:** One word that should feel "remixed" or switched on; a beat accent.
- **Not for:** Body copy; more than once every couple of seconds.

## Breakdown

- Every 2.4 s, 7 frames at 60 fps
- Two copies behind the word, offset by a fixed per-frame table (6–18 px x, ±6 px y), opposite directions
- No easing: frame-stepped on purpose

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['rgb-split'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
