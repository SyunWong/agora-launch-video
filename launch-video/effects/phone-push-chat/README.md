# phone-push-chat (手机顶走标题)

A phone rises and pushes the headline out of frame; messages pop in; the phone drops and the headline returns.

- **Status:** Recommended
- **Suits:** A mobile conversation shot.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Phone and headline move together, 0.5 s ease-out
- Messages 0.65 s apart, scale 0.6→1 back-ease from their tail side
- Drop 0.4 s ease-in; loop 4.17 s

## Code

`demo.html` (1920x1080, loop 4.17 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['phone-push-chat'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
