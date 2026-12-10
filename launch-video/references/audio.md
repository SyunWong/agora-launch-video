# Audio

Audio comes last, after the picture is approved. Any voice and music generator works; check its licence and cost before generating.

## Voice

- Pick one house voice and record the tool, voice name and speed here.
- One generation task per line.
- Generated speech runs long: plan about 2.3 words per second, play at 1.1x with `atempo=1.1`, and stretch the picture's time map rather than cramming.
- Captions follow the voiceover word for word.

## BGM

- Instrumental, about 120-125 BPM.
- Extend to length with a clean bar loop; fade out over the last 1.5 s.
- Duck under speech (about -7 dB, sidechain).

## Demo audio

In demo sections use the real call audio (the person and the agent), not narration. Cut at phrase boundaries; take picture frames from the same source times plus about 1 s so on-screen transcripts keep pace.

## Mix and attach

- Target about -16 LUFS integrated, peaks below -1 dBTP.
- When the picture changes but the sound doesn't, copy the previous MP4's audio track unchanged: `scripts/remux_audio.sh new_video.mp4 previous_version.mp4 out.mp4`. Check both durations first.
- Check the level after attaching: `ffmpeg -i out.mp4 -map 0:a -af volumedetect -f null -`.
