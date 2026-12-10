# object-to-halftone (物体变网点)

Image dissolves into a halftone grid row by row, 0.3 s.

- **Status:** Recommended
- **Suits:** Turning an object into data; "we read your content".

## Breakdown

- Image dissolves into a halftone grid row by row, 0.3 s
- Dots breathe, then shrink back and the image returns
- Loop 3.0 s

## Code

`demo.html` (1920x1080, loop 3.0 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['object-to-halftone'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
