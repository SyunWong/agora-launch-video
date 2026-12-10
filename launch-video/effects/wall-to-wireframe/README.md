# wall-to-wireframe (图墙变线框)

A wall of tiles around an input tints, then turns to outlines; next round the tiles fly back in.

- **Status:** Recommended
- **Suits:** "From raw material to structure" moments.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Tiles fly in from the centre outwards, 0.3 s back-ease, 0.03 s apart
- Tint at 0.67 s; outlines at 1.17 s
- Loop 2.5 s (timing is looser than the reference)

## Code

`demo.html` (1920x1080, loop 2.5 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['wall-to-wireframe'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
