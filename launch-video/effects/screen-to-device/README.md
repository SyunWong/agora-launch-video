# screen-to-device (窗口缩进显示器)

The app window shrinks into a monitor icon for a caption beat, then the screen grows back to full.

- **Status:** Recommended
- **Suits:** A summary beat inside a long demo.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Shrink to 0.16 over 0.33 s ease-in-out
- Caption blurs in 0.4 s
- Grow back 0.34 s; loop 5 s

## Code

`demo.html` (1920x1080, loop 5.0 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['screen-to-device'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
