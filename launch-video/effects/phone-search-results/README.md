# phone-search-results (手机搜索结果)

The headline gathers, a phone rises, a query types, then the phone pulls back as results fill in and scroll.

- **Status:** Recommended
- **Suits:** Search or catalog shots.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Headline: word-gather
- Phone rises 0.43 s; query 0.06 s per character
- Pull back 1→0.55 over 0.43 s; results stagger 0.08 s; scroll 420 px
- Loop 4.33 s

## Code

`demo.html` (1920x1080, loop 4.33 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['phone-search-results'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
