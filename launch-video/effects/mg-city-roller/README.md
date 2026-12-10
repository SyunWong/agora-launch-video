# mg-city-roller (城市滚轮)

"BUILT, </> HERE." opens a selection frame in the middle slot; a city types into it, then the list rolls up one name at a time, the frame resizing to each name, ending on a joke entry.

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** Global reach or many regions; any list where the last item can be a wink ("Mars(Beta)").
- **Not for:** Lists longer than ~6 visible steps.

## Breakdown

- 0.5–0.85 s: outer words slide away 120 px and fade; the frame (two rules, green corner dots) opens
- 0.92 s: first name types at 30 chars/s; frame width eases to fit
- 1.2–1.5 s: neighbours fade in (±1 at 50%, ±2 at 22%), grey
- Each step: list rolls one row (100 px) in 0.28 s ease-in-out, 0.45 s apart; frame width tweens between names
- Faint dashed guides run along the frame edges

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-city-roller'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
