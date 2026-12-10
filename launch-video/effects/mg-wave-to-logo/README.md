# mg-wave-to-logo (声波聚成标志)

The bracketed waveform squeezes to a bright sliver, bursts into a cloud of dots, the dots settle into the logo shape, and a fill sweeps across it (cream first, then Agora blue).

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** End card.
- **Not for:** Anywhere but the last shot.

## Breakdown

- 0.45–0.8 s: waveform and brackets squeeze to the centre; a pale sliver brightens
- 0.85–1.15 s: burst into an ellipse cloud (360 x 95 px)
- 1.1–1.85 s: dots ease onto the logo (sampled every 5 px), staggered 0.3 s
- 1.85–2.25 s: fill sweeps left to right; a 90 px cream band leads, blue behind it
- Hold on the solid logo

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-wave-to-logo'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
