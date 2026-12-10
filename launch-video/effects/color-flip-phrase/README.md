# color-flip-phrase (换句翻底色)

Each phrase flips the ground and text colours; words drop into place.

- **Status:** Not recommended (kept for reference)
- **Suits:** Two-line question and answer.
- **Not for:** Our look: a full flip to a light or saturated ground breaks brand.md, so ours only flips #000 ↔ #0F0F0F and loses most of the punch.

## Breakdown

- Loop 3.33 s, two phrases
- Phrase A: words 0.17 s apart, fade and drop 18 px, 0.25 s ease-out
- Phrase B: on the flipped ground, word-gather motion

## Code

`demo.html` (1920x1080, loop 3.33 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['color-flip-phrase'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
