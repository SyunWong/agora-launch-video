# phone-tilt-up (手机立起)

A phone lying flat tilts up to face the viewer, holds, then tips away.

- **Status:** Recommended
- **Suits:** Introducing a mobile screen.

## Breakdown

- rotateX 70°→0 with rise, 0.6 s ease-out
- Tip away 0.9 s ease-in; loop 5 s

## Code

`demo.html` (1920x1080, loop 5.0 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['phone-tilt-up'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
