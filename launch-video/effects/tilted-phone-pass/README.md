# tilted-phone-pass (倾斜手机掠过)

The caption slides off, a tilted phone sweeps up through frame while it scrolls, then exits left.

- **Status:** Recommended
- **Suits:** A dynamic pass of a mobile screen.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Phone rotate −14°→−6° while rising, 0.9 s ease-out
- Scroll 620 px; exit −1400 px 0.7 s ease-in
- Caption re-enters from the right; loop 5.5 s

## Code

`demo.html` (1920x1080, loop 5.5 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['tilted-phone-pass'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
