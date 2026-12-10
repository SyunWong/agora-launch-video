# icon-field-zoom (图标场推近)

A dense field of small icons; the camera zooms in until five large ones remain, then pulls back as the field refills from the centre.

- **Status:** Recommended
- **Suits:** "Out of all the noise, these matter."

## Breakdown

- Zoom 1→3.2 over 0.5 s ease-in-out
- Five icons pop 0.05 s apart
- Pull back 1 s; small icons return by distance from centre; loop 4.5 s

## Code

`demo.html` (1920x1080, loop 4.5 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['icon-field-zoom'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
