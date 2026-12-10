# type-with-prop (打字加道具弹入)

A word types in while a prop swings into place beside it with a small overshoot.

- **Status:** Recommended
- **Suits:** A product or feature name with its icon.
- **Not for:** Long words; scenes that already have a panel.

## Breakdown

- Letters 0.12 s apart
- Prop starts 0.3 s in: rotate −28°→0 with back-ease overshoot over 0.45 s, rises 40 px, then a damped 2° sway
- Hard cut, loop 2.67 s

## Code

`demo.html` (1920x1080, loop 2.67 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['type-with-prop'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
