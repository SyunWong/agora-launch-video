# title-list-cascade (标题上移列表落下)

A centred title moves up-left, list items with icons cascade in, then fold back.

- **Status:** Recommended
- **Suits:** Plans or steps.

## Breakdown

- Title 0.4 s ease-in-out
- Items 0.22 s apart, 0.25 s, drop 30 px
- Fold back from the bottom; loop 3.17 s

## Code

`demo.html` (1920x1080, loop 3.17 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['title-list-cascade'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
