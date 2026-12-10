# card-fly-to-slot (卡片飞入槽位)

A card lifts from a wallet icon and flies in an arc into the payment row; a confirmation chip pops.

- **Status:** Recommended
- **Suits:** Payments, attaching something to a form.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Scene blurs in 0.35 s
- Flight 0.5 s ease-in-out, arc 260 px, rotate −12°→0, scale 1→0.6
- Row updates; chip back-ease 0.23 s; loop 4.17 s

## Code

`demo.html` (1920x1080, loop 4.17 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['card-fly-to-slot'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
