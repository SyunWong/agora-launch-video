# icon-slot-rotate (图标槽轮换)

A share icon opens into "via [slot] Name"; the slot icon and the name rotate through destinations.

- **Status:** Recommended
- **Suits:** Channels (phone / chat / video), integrations.
- **Not for:** Real app proof: use a recording in the slots (SKILL.md layer 4).

## Breakdown

- Open 0.33 s ease-in-out
- Slot swaps: vertical slide 120 px, 0.25 s; name fades 0.2 s in accent then white
- Close 0.3 s; loop 5.5 s

## Code

`demo.html` (1920x1080, loop 5.5 s) loads `../_core.js` and `../_ui.js` (panels, phone frame, cursor, paths) and defines `FX['icon-slot-rotate'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
