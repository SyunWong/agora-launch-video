# wave-wipe (波浪边擦除)

A wavy edge sweeps down the frame to reveal the next screen.

- **Status:** Recommended
- **Suits:** A softer scene change.

## Breakdown

- Sweep 0.6 s ease-in-out
- Return 0.38 s; loop 3.83 s

## Code

`demo.html` (1920x1080, loop 3.83 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['wave-wipe'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
