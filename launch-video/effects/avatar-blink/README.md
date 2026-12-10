# avatar-blink (头像眨眼)

Eyes look left and right on a 2.33 s cycle.

- **Status:** Recommended
- **Suits:** Giving an agent a moment of life on a hold.

## Breakdown

- Eyes look left and right on a 2.33 s cycle
- Two blinks of 0.14 s with a slight scale-up
- Loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['avatar-blink'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
