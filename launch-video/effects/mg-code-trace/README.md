# mg-code-trace (命令行牵出代码)

A big install command; its pipe "|" draws a line down and across to a point where small shapes pop out, then the agent code types there line by line with key calls highlighted, the view following the newest line, ending on BUILD COMPLETED.

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** "From one command to a running agent": CLI install → SDK code → build.
- **Not for:** Real product proof (use a recording); code that isn't the real API (check the snippet with the SDK docs before using it in a video).

## Breakdown

- 0–0.5 s: command types (120 px mono), URL with "agora" on a cream block, then "| sh"
- 0.7–1.25 s: view moves up 430 px (ease-in-out) while the pipe line grows down, then left (0.95–1.3 s)
- 1.25 s: ten small shapes (triangle, squares, 3x3 dot grids, diamond) pop with a back-ease, staggered 0.05 s, drifting ±6 px
- 1.45 s: code types at 75 chars/s; keyword calls get blue blocks; the view scrolls one line per new line after the fourth
- End: pixel "BUILD / COMPLETED", tick box and a 52-cell green progress bar (0.8 s)

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-code-trace'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
