# button-press (按钮按下)

The cursor arrives, the button presses in and turns blue, and a thin ring eases out.

- **Status:** Recommended
- **Suits:** Click demos in designed shots.
- **Not for:** Big expanding circles: the ring grows only to 1.22x.

## Breakdown

- Cursor travels 0.4 s ease-in-out; press scale 0.95 over 0.12 s
- Ring 1→1.22, fades over 0.4 s
- Button stays blue about 1.2 s; cursor leaves; loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['button-press'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
