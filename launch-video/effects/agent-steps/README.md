# agent-steps (Agent 步骤)

A prompt types in an input, lifts into a bubble, the agent’s steps appear one by one and "Done" lands in accent; then the list clears.

- **Status:** Recommended
- **Suits:** Showing an agent working through a task.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Input types 0.035 s per character
- Bubble rises 0.3 s
- Steps 0.25 s apart, 0.2 s each; Done in #A0FAFF for 0.5 s
- Steps clear top-down 0.1 s apart; loop 5.1 s

## Code

`demo.html` (1920x1080, loop 5.1 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['agent-steps'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
