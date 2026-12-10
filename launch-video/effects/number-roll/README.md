# number-roll (号码滚动锁定)

A phone number scrambles, then locks digit by digit; a call card pops in, transcript lines follow, and a caption blurs in.

- **Status:** Recommended
- **Suits:** Assigning a phone number to a voice agent.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Digits scramble from a fixed seed, lock 0.025 s apart from left
- Call card back-ease 0.3 s; transcript 0.5 s apart
- Caption blur 10→0 over 0.5 s; loop 4.17 s

## Code

`demo.html` (1920x1080, loop 4.17 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['number-roll'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
