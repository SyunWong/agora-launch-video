# list-restack (列表收起再叠开)

Rows collapse into one, 0.6 s.

- **Status:** Recommended
- **Suits:** A library list folding to one item and fanning out.

## Breakdown

- Rows collapse into one, 0.6 s
- Fan out into a cascade
- Return to the list
- Loop 4.6 s

## Code

`demo.html` (1920x1080, loop 4.6 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['list-restack'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
