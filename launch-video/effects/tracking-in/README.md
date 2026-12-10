# tracking-in (字距收拢显影)

Letters close in from wide spacing and blur, word by word.

- **Status:** Recommended
- **Suits:** A two-part slogan ("Prompt less, ship more").
- **Not for:** Long lines.

## Breakdown

- Words 0.22 s apart; each 0.55 s, ease-out
- Each letter starts offset away from the centre by 35% of its distance, blur 10 px
- Loop 2.43 s

## Code

`demo.html` (1920x1080, loop 2.43 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['tracking-in'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
