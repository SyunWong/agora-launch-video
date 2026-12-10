# sticker-peel (贴纸揭开)

A chip lands while its backing sheet peels off to the right; the neighbouring words slide in.

- **Status:** Recommended
- **Suits:** "Live", "New", "Beta" labels.
- **Not for:** More than one sticker at a time.

## Breakdown

- Chip scale 0.55→1 in 0.3 s, rotate −8°→0 over 0.55 s
- Backing: width 100%→0 anchored right with a shrinking skew, 0.5 s ease-out
- Neighbours: 80 px slide and fade, 0.35 s
- Loop 1.62 s

## Code

`demo.html` (1920x1080, loop 1.62 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['sticker-peel'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
