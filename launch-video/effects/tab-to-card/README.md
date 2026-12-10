# tab-to-card (标签展开成卡片)

A tab label morphs and its underline slides; the tab then grows into a card that fills with rows and expands.

- **Status:** Recommended
- **Suits:** Drilling into a section.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Underline slides 0.45 s ease-in-out
- Card grows 0.33 s then 0.7 s; rows 0.15 s apart
- Card darkens and narrows; fades; loop 5.83 s

## Code

`demo.html` (1920x1080, loop 5.83 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['tab-to-card'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
