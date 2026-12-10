# mg-bracket-to-window (声波变终端窗口)

The waveform slides out of its brackets, its dots stream off and settle into a dotted window outline, which becomes a terminal window stack; a code-style line types "Human -- <TO> -- [Agent]".

- **Status:** Recommended
- **Look:** MG (`references/mg-look.md`). Not for house-look videos.
- **Suits:** Turning a conversation into something a developer builds: voice → terminal → code.
- **Not for:** Anything without a code follow-up.

## Breakdown

- 0.35–0.8 s: waveform slides right 620 px while the brackets close and follow it (ease-in-out)
- 0.42–1.2 s: 170 dots peel off, fly left, then ease onto the window outline (staggered 0.15 s)
- 1.1–1.35 s: the solid outline draws; three dotted ghost copies step up-right behind it
- 1.35–1.75 s: the stack shrinks to 0.42 and moves right; `>_` appears
- 1.6 s: line types at 16 chars/s; `<TO>` is a blue block with black text, `[Agent]` green italic

## Code

`demo.html` (1920x1080) loads `../_mg.js` (canvas helpers, MG palette, fonts) and defines `FX['mg-bracket-to-window'] = {period, draw(ctx, t)}`, a pure function of time drawn on one canvas. `_mg.js` is standalone: never load it with `_core.js` or `_helpers.js`. To use the effect in a video, copy `_mg.js`, `_mg/` and the `FX` block, and call `draw` from the main `setT`. Copy in the demo is placeholder.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
