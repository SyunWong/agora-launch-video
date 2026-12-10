# dot-to-button (圆点变按钮)

A live dot pulses, a button pops in and scales up; pressing it collapses it back into the dot.

- **Status:** Recommended
- **Suits:** Start / record / go live.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Pop 0.15 s; grow to full size 0.27 s back-ease
- Press turns blue; collapse to the dot 0.16 s
- Dot ring pulses; loop 2.17 s

## Code

`demo.html` (1920x1080, loop 2.17 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['dot-to-button'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
