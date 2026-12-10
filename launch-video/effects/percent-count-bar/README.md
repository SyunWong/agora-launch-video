# percent-count-bar (百分比进度条)

A percentage counts up fast then slows, with its bar; it holds, empties and restarts.

- **Status:** Recommended
- **Suits:** A single percentage claim.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- 0→98 over 1.17 s ease-out
- Bar fades 0.3 s; loop 2.33 s

## Code

`demo.html` (1920x1080, loop 2.33 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['percent-count-bar'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
