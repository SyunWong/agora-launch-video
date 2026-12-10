# rotating-word (轮换关键词)

The last word of a line cycles: the old one erases letter by letter, the new one lands in accent and cools to white.

- **Status:** Recommended
- **Suits:** "agents that listen / speak / act".
- **Not for:** More than four options.

## Breakdown

- Words at 0, 0.83, 1.33 s; erase over 0.18 s, right to left
- New word: fade 0.12 s in #A0FAFF, cools to white over 0.35 s
- Small icon tile bobs ±4 px beside the line
- Loop 3.33 s

## Code

`demo.html` (1920x1080, loop 3.33 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['rotating-word'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
