# slide-to-confirm (滑动确认)

The knob slides across, the label wipes away behind it, the screen changes, and the slider returns.

- **Status:** Recommended
- **Suits:** Confirm / join actions.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Drag 0.6 s ease-in-out, label clipped behind the knob
- Next screen 0.3 s
- Slider returns from the right 0.45 s; loop 2.83 s

## Code

`demo.html` (1920x1080, loop 2.83 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['slide-to-confirm'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
