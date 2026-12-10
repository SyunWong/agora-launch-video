# Build and render

Render everything locally, frame by frame. Avoid video-generation services for the picture: their footage tends to shake.

## Page structure

- One HTML file, one timeline. A single clock function `setT(seconds)` drives all animation state, so any moment can be screenshotted. Set `window.__ready=true` after `document.fonts.ready`.
- One persistent canvas draws the background dot grid (static; see `brand.md`).
- Animate only `translate3d`, opacity and small scales, with `will-change` set. Never animate font size or letter spacing.
- Measure text with canvas `measureText` or a baseline probe element to align lockups. Don't nudge by eye.
- `templates/recipes-v21/index.html` is a working example of all of this.

## Render

- Playwright with system Chrome (`executable_path="/usr/bin/google-chrome"`, `--no-sandbox`, `--allow-file-access-from-files`).
- 60 fps. Screenshot each frame as JPEG quality 92, pipe into ffmpeg (`-f image2pipe -c:v mjpeg`, libx264, CRF 16, yuv420p).
- Split the timeline across two workers and join with concat `-c copy`:

```
python3 render.py 0 882 p1.mp4 index.html &
python3 render.py 882 1764 p2.mp4 index.html & wait
printf "file 'p1.mp4'\nfile 'p2.mp4'\n" > l.txt
ffmpeg -f concat -safe 0 -i l.txt -c copy out.mp4
```

(1764 frames = 29.4 s at 60 fps; about 1 minute per worker.)

## Checks

- Stills sheet of the busiest moment per scene before the full render (`scripts/stills.py`).
- Platform check: re-encode at 5 Mbps (`scripts/compress_check.sh`) and look at fine detail (dots, small text, mono commands). Fine moving dots break up under X's compression; static ones don't.
- Scan the QR in the rendered frame.

## Timing to a voiceover

Get Whisper from GitHub releases: `k2-fsa/sherpa-onnx` → `asr-models/sherpa-onnx-whisper-base.en.tar.bz2`, run with `pip install sherpa-onnx`. Transcribe the whole clip, then 3-second windows every 1.5 s, to locate each phrase; check against an energy envelope. Key every reveal and highlight to those times.
