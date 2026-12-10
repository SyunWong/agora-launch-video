# pill-spinner-check (加载到完成)

The button shrinks to a spinner, completes with a tick, then opens back.

- **Status:** Recommended
- **Suits:** Deploy / run / generate moments.
- **Not for:** —

## Breakdown

- Shrink 300→120 px wide in 0.28 s, ease-in-out
- Spinner 0.75 s; done: fill #A0FAFF, tick back-ease 0.25 s
- Expand back with overshoot 0.5 s; label fades in; loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['pill-spinner-check'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
