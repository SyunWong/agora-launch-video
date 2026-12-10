# beat-hard-cut (一拍一词的硬切)

One phrase per beat, hard cuts between them; each phrase drifts slowly upward, the last one lifts away.

- **Status:** Captions/subtitles only
- **Suits:** A roll call of short items in rhythm ("voice / video / chat agents too / anywhere, anytime").
- **Not for:** Headlines that need to stay readable for long.

## Breakdown

- Beats at 0, 1.17, 2.0, 3.33 s (loop 5.33 s)
- Words within a phrase land 0.16 s apart, no fade
- Drift up 38 px per second; the last phrase accelerates up 170 px (ease-in) before the cut

## Code

`demo.html` (1920x1080, loop 5.33 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['beat-hard-cut'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
