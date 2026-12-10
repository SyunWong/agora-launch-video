# Process

The order matters more than any visual rule. Skipping a step cost several full rebuilds.

## 1. Content per frame

From the launch text and the voiceover script, decide for every frame: what it says (headline, caption), what it shows (panel, recording, command, cards), and which moment of the voiceover it sits on. Check every name, command and number against Layer 2 now, not later.

Deliver this as designed still frames at full size in the house look, one per shot, on one contact sheet. Not a wireframe, not a table.

The reviewer fixes the content here. Do not animate anything yet.

## 2. Lock the frames

- Change one thing per round. When the reviewer asks about composition, answer about composition; don't restyle at the same time.
- When a direction is open, show 2 to 4 variants side by side on one sheet, one line of description each, and recommend one with a reason.
- A question about motion ("is it supposed to move?") gets a short motion clip (5 to 15 s), not stills. When several motion options are on the table, play them together in one split-screen clip.
- When the reviewer says something "feels AI" or "looks templated", the problem is composition conventions (centred headline, gradient, grain, corner labels). A palette change won't fix it.
- When feedback conflicts, ask who decides before changing anything.

## 3. Animate

Only after every frame is approved. Team feedback usually lands here; expect one more round.

- Motion comes from the content: what the voiceover says decides what moves and in what order.
- Screenshot the busiest moment of each scene and look at them before rendering.
- Render once, then deliver.

## 4. Audio

BGM and voice, mixed and attached last. See `audio.md`.

## 5. Deliver

The MP4 (with sound), the source zip, the stills sheet and a list of recording slots with durations.

## Revisions to an approved film

- Work on the previous version's source. Never rebuild it from notes or memory: rebuilt layouts and motion drift.
- When the ask is a restyle (font, colour, texture), change exactly those and nothing else: same timeline, shots, motion, audio, QR.
- Show old and new side by side at the same 6 to 8 timestamps (`scripts/stills.py` on both sources) before or with the render.
- Re-render only what changed when possible; carry the audio over from the previous MP4 unchanged (`scripts/remux_audio.sh`).
- Number versions forward (V18 → V19 …) and say in one line what changed.

## How this goes wrong

- **Animating before the frames were approved.** It costs full rebuilds.
- **Rebuilding an approved film from notes** instead of editing its source. Layout and motion drifted.
- **Delivering a silent video.** The source zip has no audio. Ask for the previous MP4 at the start.
- **Answering a composition question with a restyle**, or fixing "too AI" with a new palette.
- **Dots doing too much.** Particle sphere, sound-wave dots, flow fields, dot trails, dot outlines and ripples were all tried and rejected. The background texture is one quiet static grid.
- **Trusting a remembered number or name.** Check the live source.
- **Shaky footage from a generation tool.** Rebuild shots as HTML and render frame by frame.
