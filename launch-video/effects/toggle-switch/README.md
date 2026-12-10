# toggle-switch (开关拨动)

The knob slides with a stretch and the track fades to blue.

- **Status:** Recommended
- **Suits:** Turning a feature on.
- **Not for:** —

## Breakdown

- On: 0.25 s ease-in-out; knob widens to 1.42x mid-move
- Off 0.96 s later, 0.34 s
- Loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['toggle-switch'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
