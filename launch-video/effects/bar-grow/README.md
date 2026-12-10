# bar-grow (柱状图生长)

Bars grow left to right with a small overshoot, the last one in accent; they drop away the same way.

- **Status:** Recommended
- **Suits:** A simple comparison or growth claim.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Bars 0.08 s apart, 0.45 s back-ease
- Drop 0.2 s ease-in, 0.06 s apart; loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['bar-grow'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
