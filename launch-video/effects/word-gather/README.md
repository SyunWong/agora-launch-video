# word-gather (逐词弹入后收拢)

Words pop in one by one with wide gaps, then the gaps close and the line settles. Key words in blue. Phrases hard-cut.

- **Status:** Captions/subtitles only
- **Suits:** Subtitles and captions that follow the voiceover word by word.
- **Not for:** Headlines (word-by-word headline reveals are banned).

## Breakdown

- Words 0.075 s apart; each fades 0→1 in 0.12 s and drops 10 px, ease-out
- Extra gap starts at 0.75 em and closes to 0 over 0.5 s, ease-in-out, starting after the last word
- Phrase ends with a hard cut; the next phrase starts on a fresh line
- Variant `word-gather-b` (v2 #4): same motion, two phrases on a 3 s loop

## Code

`demo.html` (1920x1080, loop 5.0 s) loads `../_core.js` (shared helpers, palette, icon glyphs) and defines `FX['word-gather'] = {period, build(stage), set(state, t)}`. To use it in a video, copy the `FX` block and `_core.js` helpers into the video's `index.html` and call `set` from the main `setT`. Copy in the demo is placeholder; replace it with the launch's real text.

Render the demo: `python3 ../../templates/recipes-v21/render.py 0 <frames> out.mp4 demo.html`.
