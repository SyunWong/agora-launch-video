# drift-in (模糊横移入场)

A line slides in from the left with motion blur, then keeps drifting slowly.

- **Status:** Recommended
- **Suits:** A short title arriving.
- **Not for:** The reference ripple background (expanding circles, banned).

## Breakdown

- Slide −1500→0 px over 0.75 s, ease-out, blur 8→0 px
- Letters fade 0.02 s apart; continuous drift −60 px/s
- Loop 2.17 s

## Code

`demo.html` (1920x1080, loop 2.17 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['drift-in'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
