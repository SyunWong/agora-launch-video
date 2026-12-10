# caption-type-icon (字幕打字插图标)

A caption types; an icon chip pops in before the last word.

- **Status:** Captions/subtitles only
- **Suits:** Captions over a recording.
- **Not for:** Headlines (typing outside an input).

## Breakdown

- Characters 0.07 s apart
- Icon 1.17 s in: scale 0.3→1, 0.25 s back-ease
- Last word types after the icon; loop 3.33 s

## Code

`demo.html` (1920x1080, loop 3.33 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['caption-type-icon'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
