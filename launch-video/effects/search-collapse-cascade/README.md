# search-collapse-cascade (搜索收成图标后列表瀑布入场)

A search pill types, collapses into an icon that docks in a toolbar, then list rows cascade in; it blurs to a stat beat.

- **Status:** Recommended
- **Suits:** Search → results in a dashboard.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Collapse 0.23 s; dock 0.3 s
- Rows 0.12 s apart, slide 300 px and 40 px up, 0.35 s
- Blur to stat 0.25 s; loop 4.5 s

## Code

`demo.html` (1920x1080, loop 4.5 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['search-collapse-cascade'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
