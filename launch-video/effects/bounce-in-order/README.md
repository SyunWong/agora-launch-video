# bounce-in-order (弹跳入场加下单)

An icon tile bounces in with a squash, a chip pops beside it; then an order card rises and the cursor pays.

- **Status:** Recommended
- **Suits:** Commerce flows.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Drop with 2.5 bounces over 0.8 s, squash up to 12%
- Chip back-ease 0.2 s
- Order card 0.4 s; Pay turns blue then cyan "Paid"; loop 5 s

## Code

`demo.html` (1920x1080, loop 5.0 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['bounce-in-order'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
