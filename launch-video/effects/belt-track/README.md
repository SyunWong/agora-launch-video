# belt-track (色块传送带)

A belt of coloured blocks slides sideways and stops on one; a text note appears with a phrase highlighted and an alert pops.

- **Status:** Recommended
- **Suits:** Stepping through a pipeline to one stage.

## Breakdown

- Belt slides 1.45 s ease-in-out to the target block
- Belt lifts 160 px; note appears
- Highlight grows 0.3 s; alert back-ease 0.25 s; loop 4.44 s

## Code

`demo.html` (1920x1080, loop 4.44 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['belt-track'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
