# blur-letter-in (逐字模糊显影)

Letters sharpen from a heavy blur, left to right; they leave the same way.

- **Status:** Captions/subtitles only
- **Suits:** One short word or greeting (a voice agent saying "hello.").
- **Not for:** Headlines (brand.md bans letter-by-letter or word-by-word headline reveals).

## Breakdown

- In: letters 0.09 s apart, each 0.32 s, opacity 0→1 and blur 30→0 px, ease-out
- Hold about 1.2 s
- Out: letters 0.07 s apart, each 0.26 s, blur 0→30 px and opacity 1→0, linear
- Loop 2.4 s

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['blur-letter-in'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
