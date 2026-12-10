# prompt-to-answer (提问到回答)

A prompt types, the cursor sends it, it lifts into a bubble, steps tick, and the answer cards land.

- **Status:** Recommended
- **Suits:** The full ask-and-answer flow in one shot.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Typing 0.025 s per character; cursor press
- Bubble flies up-right 0.33 s
- Steps 0.18 s apart; answers stagger 0.1 s; loop 5.67 s

## Code

`demo.html` (1920x1080, loop 5.67 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['prompt-to-answer'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
