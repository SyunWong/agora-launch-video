# mg-pixel-swap (像素标题换场)

Pixel headline and photo slots trade places: the old headline smears sideways and its photos block up; the new headline types in with a green bar caret and its photos sharpen out of big blocks.

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** A run of use cases or customer scenes ("Online meeting → Voice chat room"), each with a few real photos or screenshots.
- **Not for:** House-look videos (pixel type is banned there); scenes without real images (the slots need them).

## Breakdown

- Scene A in at 0: headline types 30 chars/s, subtitle types after it at 60 chars/s, partner row fades 0.5–0.8 s
- Photo slots arrive as 44 px blocks, staggered 0.07 s, and sharpen to full detail over ~0.55 s each (ease-out); blue corner ticks fade in with them
- Out (0.3 s): headline drawn six times with growing x offset (0–230 px) and falling alpha; photos block up by +50 px while fading
- Scene B starts typing 0.25 s before A has fully gone, so the frame is never empty

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-pixel-swap'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
