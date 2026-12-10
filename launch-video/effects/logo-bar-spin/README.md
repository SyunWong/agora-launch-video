# logo-bar-spin (标志收成竖条)

Logo folds into a bar 0.25 s.

- **Status:** Recommended
- **Suits:** A logo sting between beats.

## Breakdown

- Logo folds into a bar 0.25 s
- Bar grows tall with overshoot, tilts, shrinks
- Logo unfolds from the bar 0.35 s
- Loop 3.03 s

## Code

`demo.html` (1920x1080, loop 3.03 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['logo-bar-spin'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
