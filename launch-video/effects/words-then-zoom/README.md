# words-then-zoom (逐词淡入后推近)

A small line fades in word by word, then the whole line punches in.

- **Status:** Recommended
- **Suits:** The punchline of a section ("time to ship it").
- **Not for:** Lines that would overflow at 1.75x.

## Breakdown

- Words 0.17 s apart, each fades over 0.3 s
- Zoom 1→1.75 over 0.16 s, ease-out, 0.62 s in
- Hold, then hard cut at 1.5 s; loop 2 s

## Code

`demo.html` (1920x1080, loop 2.0 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['words-then-zoom'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
