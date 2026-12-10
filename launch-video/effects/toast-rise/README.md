# toast-rise (通知卡升起)

A notification rises from below, overshoots a touch, settles, then drops away.

- **Status:** Recommended
- **Suits:** Events ("Agent joined the call").
- **Not for:** Large panels (use panel-rise).

## Breakdown

- Rise 0.45 s back-ease
- Hold 1.2 s; drop 0.34 s ease-in
- Loop 2.4 s

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['toast-rise'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
