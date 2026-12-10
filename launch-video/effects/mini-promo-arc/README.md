# mini-promo-arc (迷你宣传片)

Four beats: a card gets stamped, a multiplier counts up over bars, the logo end card with a button press, then a problem headline with cards flying in.

- **Status:** Reference structure (a sequence, not one effect)
- **Suits:** Planning a 8–10 s cut-down.

## Breakdown

- Each beat blurs in/out over 0.25 s
- Stamp back-ease 0.25 s; count 0.7 s
- Button press and label swap; cards fly in 0.4 s staggered

## Code

`demo.html` (1920x1080, loop 8.5 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['mini-promo-arc'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
