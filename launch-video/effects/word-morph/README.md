# word-morph (逐词变形换句)

Words that differ between two sentences swap in place one by one; shared words stay.

- **Status:** Recommended
- **Suits:** Before/after lines ("start with a prompt," → "end with a live agent").
- **Not for:** Sentences with nothing in common.

## Breakdown

- Slots 0.1 s apart; swap 0.25–0.28 s, blur 12→0 px
- Whole line blurs out 0.06 s per word, gap, blurs back in
- Loop 3.67 s

## Code

`demo.html` (1920x1080, loop 3.67 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['word-morph'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
