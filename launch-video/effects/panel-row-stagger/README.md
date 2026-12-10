# panel-row-stagger (一排面板错落进出)

A row of panels steps out in a stagger and comes back.

- **Status:** Recommended
- **Suits:** Refreshing a set of options.

## Breakdown

- Out 0.2 s ease-in, 0.04 s apart
- In 0.25 s ease-out, 0.05 s apart; loop 2.83 s

## Code

`demo.html` (1920x1080, loop 2.83 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['panel-row-stagger'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
