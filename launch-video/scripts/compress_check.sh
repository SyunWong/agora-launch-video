#!/usr/bin/env bash
# Re-encode at about X/LinkedIn bitrate to see how fine detail survives.
# Usage: compress_check.sh master.mp4 out.mp4
set -euo pipefail
ffmpeg -v error -y -i "$1" -c:v libx264 -preset medium -b:v 5M -maxrate 5M -bufsize 10M -pix_fmt yuv420p -c:a copy "$2"
