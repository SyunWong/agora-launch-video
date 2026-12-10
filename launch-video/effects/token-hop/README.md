# token-hop (令牌跳行)

A token hops in arcs between rows of chips; alerts pop where it lands.

- **Status:** Recommended
- **Suits:** Hand-offs between steps.

## Breakdown

- Hops 0.4–0.6 s ease-in-out, 120 px arcs
- Alerts back-ease 0.2 s; loop 2.47 s

## Code

`demo.html` (1920x1080, loop 2.47 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['token-hop'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
