# push-to-input (推向输入框)

The camera pushes towards an input while a prompt types; on send it pulls back and the thread scrolls up.

- **Status:** Recommended
- **Suits:** Showing a prompt being written.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Push 1→1.35 around the input, 0.8 s ease-in-out
- Characters 0.025 s apart
- Send button flashes cyan; pull back 0.35 s; thread scrolls 340 px over 0.8 s

## Code

`demo.html` (1920x1080, loop 3.33 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['push-to-input'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
