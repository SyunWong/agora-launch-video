# sheet-checklist (底部面板勾选)

A sheet slides up over the phone, a name types, members tick in order, Start activates, and the sheet drops.

- **Status:** Recommended
- **Suits:** Setting something up on mobile.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Sheet up 0.2 s ease-out
- Name 0.03 s per character; ticks 0.17 s apart
- Start turns blue; drop 0.25 s; loop 2.83 s

## Code

`demo.html` (1920x1080, loop 2.83 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['sheet-checklist'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
