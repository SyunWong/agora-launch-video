# node-scene-swap (节点场景切换)

Connected node cards blur away, the title retypes, and new nodes fade in on their dashed connectors.

- **Status:** Recommended
- **Suits:** Switching between two stages of a pipeline (Compose → Organize).
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Nodes fade/blur in 0.08 s apart, 0.3 s each
- Title types 0.05 s per character
- Scene swap every 1.0 / 2.0 s of a 3 s loop

## Code

`demo.html` (1920x1080, loop 3.0 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['node-scene-swap'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
