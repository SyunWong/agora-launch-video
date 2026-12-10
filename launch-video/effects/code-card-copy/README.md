# code-card-copy (代码卡复制)

A code card rises, lines type in, the cursor hits Copy, which flashes blue and ticks; the card blurs away.

- **Status:** Recommended
- **Suits:** A "copy this snippet" moment.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Card rises 0.35 s ease-out
- Lines 0.08 s apart, 0.012 s per character (mono)
- Copy: press 0.12 s, blue 0.35 s, then tick
- Blur out 0.2 s; loop 4.17 s

## Code

`demo.html` (1920x1080, loop 4.17 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['code-card-copy'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
