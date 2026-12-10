# card-zoom-chip (卡片推进到数据签)

The camera flies from a list card into a stat chip, the number counts, then flies back.

- **Status:** Recommended
- **Suits:** Drilling into one figure.

## Breakdown

- Push to 1.6 over 1 s
- Fly to the chip 0.7 s ease-in-out, scale 2.4
- Count 0.7 s; fly back 0.7 s; loop 4.2 s

## Code

`demo.html` (1920x1080, loop 4.2 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['card-zoom-chip'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
