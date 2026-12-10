# terminal-lift (终端上移揭示)

A terminal card types a prompt and a command, grows with each line, then lifts away to reveal the result.

- **Status:** Recommended
- **Suits:** CLI moments ("agora agent run").
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Mono text 0.02–0.025 s per character
- Card height steps 260→330→460
- Lift out 0.4 s ease-in; result fades in; loop 3.5 s (timing is looser than the reference)

## Code

`demo.html` (1920x1080, loop 3.5 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['terminal-lift'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
