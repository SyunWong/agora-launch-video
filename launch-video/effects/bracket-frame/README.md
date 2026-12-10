# bracket-frame (角标框随字伸缩)

Corner marks hug the text and resize as the words change.

- **Status:** Recommended
- **Suits:** Labelling a term or a state ("{ on a call }").
- **Not for:** Corner dots (dots are never used for guidance); ours are L-shaped strokes.

## Breakdown

- Phrases at 0, 2.4, 3.16, 3.5 s of a 3.83 s loop
- Corners tween to the new text bounds over 0.35 s, ease-in-out
- Text fades in over 0.15 s

## Code

`demo.html` (1920x1080, loop 3.83 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['bracket-frame'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
