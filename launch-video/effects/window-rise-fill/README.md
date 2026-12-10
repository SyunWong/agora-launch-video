# window-rise-fill (窗口升起推满)

An app window rises small from below, grows to fill the frame, then the camera pushes in slowly while the cursor moves.

- **Status:** Recommended
- **Suits:** Opening a product demo shot.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Rise: y +700→0 at scale 0.5, 0.47 s ease-out
- Grow 0.5→0.98, 0.4 s ease-in-out
- Push 1→1.06 over the rest of the 2.83 s loop

## Code

`demo.html` (1920x1080, loop 2.83 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['window-rise-fill'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
