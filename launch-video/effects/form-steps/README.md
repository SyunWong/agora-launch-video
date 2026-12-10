# form-steps (表单逐题)

An arrow button pops, then question cards cut by in sequence, each answered by the cursor.

- **Status:** Recommended
- **Suits:** Onboarding or setup flows.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Arrow pop 0.2 s back-ease
- Each question slides 120 px in 0.2 s; picks highlight blue
- Slider question drags; loop 6 s

## Code

`demo.html` (1920x1080, loop 6.0 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['form-steps'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
