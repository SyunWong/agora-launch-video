# phone-scroll-caption (手机滚动配字)

A phone rises beside a two-line caption and scrolls; the caption swaps as the screen moves.

- **Status:** Recommended
- **Suits:** Pairing a benefit line with a scrolling screen.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Phone rises 0.67 s ease-out
- Inner scroll 700 px over 0.67 s
- Caption crossfades 0.25 s at the scroll; loop 3.83 s

## Code

`demo.html` (1920x1080, loop 3.83 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['phone-scroll-caption'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
