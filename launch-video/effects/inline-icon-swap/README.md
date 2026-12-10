# inline-icon-swap (文中图标替换)

A line types out with icon slots in brackets; the icons then swap one by one.

- **Status:** Captions/subtitles only
- **Suits:** Listing capabilities inline ("Add (mic)(cam)(chat) to any app").
- **Not for:** Headlines; typing outside an input (banned): use the swap part alone in a headline.

## Breakdown

- Characters 0.045 s apart; icon tiles pop from scale 0.5 to 1 in 0.2 s
- Swaps 1.5 s and 1.83 s after the line starts: old icon 1→0.6 and fades, new icon 0.6→1, 0.25 s ease-out
- Loop 4 s

## Code

`demo.html` (1920x1080, loop 4.0 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['inline-icon-swap'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
