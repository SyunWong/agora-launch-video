# panel-punch-in (面板前冲)

A dashboard panel punches forward and returns, tinting while it is forward.

- **Status:** Recommended
- **Suits:** Emphasising one panel on a beat.

## Breakdown

- Scale up to 1.45 and back over 1.3 s (sine of ease-in-out)
- Tint #0F2236 while forward; loop 2.47 s

## Code

`demo.html` (1920x1080, loop 2.47 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['panel-punch-in'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
