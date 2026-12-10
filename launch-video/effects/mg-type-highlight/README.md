# mg-type-highlight (高亮块打字)

A hatched blue block flickers where the key word will sit, turns solid and the word types inside it; the rest of the line then types out around it in code colours; at the end the line folds into "[]".

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** A tagline with one key word ("TO THE WORLD. [IN (REAL TIME.)]"), written as code.
- **Not for:** Long lines (keep it under ~30 characters).

## Breakdown

- 0–0.18 s: hatched block flickers (2 of every 3 frames), hatch drifting
- 0.18 s: block goes solid; key word types inside at 32 chars/s in black italic
- 0.3 s: the words before it type at 30 chars/s; 0.55 s: the words after it type at 28 chars/s with per-segment colours
- 2.7–3.0 s: the line squeezes horizontally to the centre and fades, leaving "[]" with a blue caret

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-type-highlight'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
