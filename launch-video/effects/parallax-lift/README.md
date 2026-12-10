# parallax-lift (整屏上推退场)

Title and ground slab lift out together at different speeds; the next scene rises from below.

- **Status:** Recommended
- **Suits:** Scene changes.
- **Not for:** Scenes with many floating parts.

## Breakdown

- Rise in: ground +500→0, title +200→0, 0.55 s ease-out
- Lift out: ground −900, title −620, 0.6 s ease-in
- Loop 4 s

## Code

`demo.html` (1920x1080, loop 4.0 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['parallax-lift'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
