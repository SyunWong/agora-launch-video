# morph-island (灵动岛变形)

One container morphs through a whole flow: button → spinner → tick → progress pill → player card → volume slider.

- **Status:** Recommended
- **Suits:** Showing a full flow in one shot.
- **Not for:** Real app UI: a recording reads truer (see SKILL.md layer 4).

## Breakdown

- Size keyframes tween 0.2–0.25 s ease-in-out
- Contents crossfade with blur 10→0 px, 0.12 s
- Cursor presses, scrubs the bar, drags the volume
- Loop 5.3 s

## Code

`demo.html` (1920x1080, loop 5.3 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['morph-island'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
