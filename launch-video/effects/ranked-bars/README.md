# ranked-bars (排名条形图)

A mono headline types, then ranked rows draw their bars in a stagger with one row highlighted; it scrolls away.

- **Status:** Recommended
- **Suits:** Rankings and breakdowns.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Headline 0.03 s per character
- Bars 0.08 s apart, 0.45 s ease-in-out; highlight in blue
- Scroll out 0.3 s ease-in; loop 5.4 s

## Code

`demo.html` (1920x1080, loop 5.4 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['ranked-bars'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
