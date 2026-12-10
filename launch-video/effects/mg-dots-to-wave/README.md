# mg-dots-to-wave (点阵聚成声波)

A scattered field of dots gathers into a vertical capsule, packs into one bar, then brackets open and the bar spreads into a dotted waveform; a caption types under it.

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** The moment a voice appears: "now the agent talks", the first line of a call.
- **Not for:** Backgrounds (the dot field is a transition, not a texture).

## Breakdown

- 0–0.35 s: 520 dots fade in at random positions, drifting a few px
- 0.45–1.25 s: each dot eases (in-out) to a capsule outline or its core, staggered up to 0.25 s
- 1.05–1.4 s: the capsule squeezes to a bar (x × 0.18) and turns blue/green
- 1.4–1.85 s: brackets open 80 → 660 px wide (ease-out), waveform spreads 14 → 580 px
- 1.95 s: caption types at 26 chars/s

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-dots-to-wave'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
