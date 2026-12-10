# agora-launch-video

A Claude skill for making short product launch videos in HTML, frame by frame. Built by the Agora DevX team: house look, frames-first process, 179 motion effects, and render and audio notes.

```
launch-video/
  SKILL.md                 entry point
  references/brand.md      our video look: colours, type, texture, banned list
  references/effects.md    how to learn and reuse effects; index
  effects/                 approved effects: README with breakdown + code, preview clip
  references/process.md    content per frame → animation → audio; review rounds; revisions
  references/render.md     HTML timeline, frame-by-frame render, checks
  references/audio.md      voice, BGM, mixing, remux
  scripts/                 stills.py, remux_audio.sh, compress_check.sh, make_gallery.py
  templates/               HTML source of two Agora Recipes videos (v21 is the reference build)
docs/
  effects-gallery.md                every effect as a looping GIF (generated)
  gallery/                          the GIFs, kept outside launch-video/ so the skill zip stays small
```

## Effects library

179 motion effects (171 in the house look, 8 in the MG look), each with a breakdown, code and a preview. **[See them all in the gallery →](docs/effects-gallery.md)**

<table><tr><td><a href="launch-video/effects/word-slam/README.md"><img src="docs/gallery/word-slam.gif" width="200" alt="word-slam"></a><br><sub><code>word-slam</code></sub></td><td><a href="launch-video/effects/rgb-split/README.md"><img src="docs/gallery/rgb-split.gif" width="200" alt="rgb-split"></a><br><sub><code>rgb-split</code></sub></td><td><a href="launch-video/effects/diagonal-wipe/README.md"><img src="docs/gallery/diagonal-wipe.gif" width="200" alt="diagonal-wipe"></a><br><sub><code>diagonal-wipe</code></sub></td><td><a href="launch-video/effects/push-slide/README.md"><img src="docs/gallery/push-slide.gif" width="200" alt="push-slide"></a><br><sub><code>push-slide</code></sub></td></tr><tr><td><a href="launch-video/effects/candle-rebuild/README.md"><img src="docs/gallery/candle-rebuild.gif" width="200" alt="candle-rebuild"></a><br><sub><code>candle-rebuild</code></sub></td><td><a href="launch-video/effects/tile-field-shift/README.md"><img src="docs/gallery/tile-field-shift.gif" width="200" alt="tile-field-shift"></a><br><sub><code>tile-field-shift</code></sub></td><td><a href="launch-video/effects/card-ring-band/README.md"><img src="docs/gallery/card-ring-band.gif" width="200" alt="card-ring-band"></a><br><sub><code>card-ring-band</code></sub></td><td><a href="launch-video/effects/avatar-wordmark/README.md"><img src="docs/gallery/avatar-wordmark.gif" width="200" alt="avatar-wordmark"></a><br><sub><code>avatar-wordmark</code></sub></td></tr></table>

## Install

Claude Code:

```
git clone https://github.com/SyunWong/agora-launch-video.git
mkdir -p ~/.claude/skills && cp -r agora-launch-video/launch-video ~/.claude/skills/
```

Claude app: zip the `launch-video` folder and upload it as a skill.

## Setup

Needs Python, Playwright, Chrome at `/usr/bin/google-chrome`, and ffmpeg.

**Fonts.** MiSans is not included: get it from [Xiaomi](https://hyperos.mi.com/font/en/) and save the variable TTF as `misans-vf.ttf` in the template folder. Without it, pages fall back to a system font. JetBrains Mono (OFL) is included. The templates have no audio.

The Agora name and logo are Agora trademarks; replace them, the colours and the QR code for your own videos.
