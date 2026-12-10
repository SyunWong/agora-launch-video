# status-list (列表落位加状态签)

Cards land with a blur stagger, then status chips pop in order; the list blurs into a second screen where a command types into an input.

- **Status:** Recommended
- **Suits:** Results ("Answered / Saved / Booked") followed by the command.
- **Not for:** More than four rows.

## Breakdown

- Cards 0.17 s apart, 0.4 s, blur 10→0, y +24→0, ease-out
- Chips at 0.5, 0.83, 1.5 s: scale 0.6→1, back-ease 0.22 s
- Blur crossfade to the input screen 0.2 s; mono command types 0.06 s per character
- Loop 4.67 s

## Code

`demo.html` (1920x1080, loop 4.67 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['status-list'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
