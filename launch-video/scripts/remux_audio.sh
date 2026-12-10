#!/usr/bin/env bash
# Put the audio track of a previous cut onto a new picture, unchanged.
# Usage: remux_audio.sh new_picture.mp4 previous_cut_with_audio.mp4 out.mp4
set -euo pipefail
new="$1"; old="$2"; out="$3"
echo "picture: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$new") s"
echo "audio:   $(ffprobe -v error -select_streams a -show_entries stream=duration -of csv=p=0 "$old") s"
ffmpeg -v error -y -i "$new" -i "$old" -map 0:v -map 1:a -c:v copy -c:a copy "$out"
ffmpeg -i "$out" -map 0:a -af volumedetect -f null - 2>&1 | grep -E "mean_volume|max_volume"
