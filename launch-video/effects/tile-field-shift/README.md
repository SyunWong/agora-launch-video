# tile-field-shift (图标场变形)

Grid with one tile ringed and an info card.

- **Status:** Recommended
- **Suits:** One set of items seen as a grid, a chart and a flow.

## Breakdown

- Grid with one tile ringed and an info card
- Tiles fall into candle columns, then an arc, then back to the grid, staggered 8 ms per tile
- Loop 6 s
- Loop 6 s

## Code

`demo.html` (1920x1080, loop 6 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['tile-field-shift'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
