# lens-pass (放大镜扫过)

A ring lens crosses the frame 2.4 s ease-in-out.

- **Status:** Recommended
- **Suits:** "See it all": focusing on details in a cluster.

## Breakdown

- A ring lens crosses the frame 2.4 s ease-in-out
- Tiles under it scale up by distance
- Loop 3.83 s

## Code

`demo.html` (1920x1080, loop 3.83 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['lens-pass'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
