# card-dip (缩成卡片再回满)

A full-bleed screen dips back into a rounded card and returns, marking a beat without cutting.

- **Status:** Recommended
- **Suits:** A pause between two actions on the same screen.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Scale 1→0.86 and back, corner radius 0→40 px, opacity 1→0.55 and back, 0.75 s sine ease
- Loop 3 s

## Code

`demo.html` (1920x1080, loop 3.0 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['card-dip'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
