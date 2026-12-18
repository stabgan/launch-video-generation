#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
bun install --frozen-lockfile

render_args=(render src/Root.tsx ProductDemo out/video-silent.mp4 --codec h264 --crf 18 --concurrency 4)
if [[ -n "${BROWSER_EXECUTABLE:-}" ]]; then
  render_args+=(--browser-executable "$BROWSER_EXECUTABLE")
fi
bunx remotion "${render_args[@]}"

if [[ ! -f audio/voice.mp3 ]]; then
  echo "Missing audio/voice.mp3. Run scripts/make-voiceover.py with Caramel-2 first." >&2
  exit 1
fi

python3 scripts/make-music.py out/music.wav
ffmpeg -y -hide_banner -loglevel error \
  -i out/video-silent.mp4 -i audio/voice.mp3 -i out/music.wav \
  -filter_complex "[1:a]aresample=48000,volume=1.0[v];[2:a]aresample=48000,volume=0.18,afade=t=in:st=0:d=1.2,afade=t=out:st=58.6:d=1.4[m];[v][m]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 25 -tune animation -profile:v high -level 4.1 -pix_fmt yuv420p \
  -c:a aac -ar 48000 -ac 2 -b:a 128k -t 60 -movflags +faststart openrouter-mcp-demo.mp4
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,sample_rate,channels -of default=nw=1 openrouter-mcp-demo.mp4
