# slice-glitch (横切错位)

A word is cut into horizontal slices that shift sideways for a few frames.

- **Status:** Recommended
- **Suits:** A beat accent on one word (errors, before/after).

## Breakdown

- Four slices, frame-stepped offsets for 0.38 s
- Every 2.4 s

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['slice-glitch'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
