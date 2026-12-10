# mg-text-to-globe (文字碎成地球)

The selected word pushes in and breaks into pixel blocks, the blocks fly onto a turning dotted globe that lights green nodes and grows orbit arcs, then the globe shrinks into a hatched block that becomes the next highlighted word.

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** From a place or list to "the whole world"; scale claims.
- **Not for:** House-look videos (the particle sphere is banned there).

## Breakdown

- 0.3–0.75 s: word and frame push in to 2.2x, neighbours fade
- 0.75–1.45 s: 900 sphere points start on the word's pixels (jittering), then ease onto the sphere, staggered
- Sphere turns 0.55 rad/s, tilted 0.32 rad; front dots brighter
- 1.6 s: nine green nodes light in turn; 1.9 s: two tilted orbit arcs with a green head
- 2.75–3.15 s: radius 250 → 46; 3.15 s hatched block; 3.45 s solid with "WORLD." typing (hands off to mg-type-highlight)

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-text-to-globe'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
