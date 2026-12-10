# phone-rise-ticker (手机缓升加跳数)

A phone rises slowly while a figure ticks; then it blurs away and rises again.

- **Status:** Recommended
- **Suits:** Metrics on mobile.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Rise 450 px over 2 s ease-out; number ticks over 1.1 s
- Fade and blur 0.6 s; loop 3.17 s

## Code

`demo.html` (1920x1080, loop 3.17 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['phone-rise-ticker'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
