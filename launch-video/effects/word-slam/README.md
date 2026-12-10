# word-slam (一词一拍放大落定)

One word per beat. Each word appears at 1.55x and settles to full size; every third word fades out before the next.

- **Status:** Recommended
- **Suits:** A three-beat tagline read as separate beats ("Make / it / talk.").
- **Not for:** Sentences; anything longer than three or four words.

## Breakdown

- Beat: 0.8 s per word, loop 2.4 s
- Arrival: appears at once at scale 1.55, scales to 1.0 over 0.30 s, ease-out
- Exit: hard cut, except the last word, which fades over 0.06 s before a 0.03 s gap

## Code

`demo.html` (1920x1080, loop 2.4 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['word-slam'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
