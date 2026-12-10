# phrase-tail-swap (句尾换词)

The tail of a line drops away; new words pop in wide and gather onto the kept start.

- **Status:** Captions/subtitles only
- **Suits:** Same subject, different endings ("Build voice agents today" → "… with one command").
- **Not for:** Headlines (word-by-word).

## Breakdown

- First phrase: word-gather, 0.17 s apart
- Tail removed at once; new words 0.07 s apart with 70 px extra gaps, closing over 0.45 s
- Loop 3 s

## Code

`demo.html` (1920x1080, loop 3.0 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['phrase-tail-swap'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
