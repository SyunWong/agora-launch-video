# zoom-out-to-input (大字拉远进输入框)

A big word types with a caret, then the camera pulls back and it becomes the start of a prompt in an input; the cursor sends it.

- **Status:** Recommended
- **Suits:** Openings. Replaces caret-type: the typing ends inside an input.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Big word: 4 letters in 0.5 s
- Pull back 6→1 over 0.33 s ease-in-out; the input fades in
- Prompt continues at 0.035 s per character; send turns blue; loop 4 s

## Code

`demo.html` (1920x1080, loop 4.0 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['zoom-out-to-input'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
