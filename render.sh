#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
OUTPUT_NAME="${OUTPUT:-openrouter-mcp-demo.mp4}"
bun install --frozen-lockfile

render_args=(render src/Root.tsx ProductDemo out/video-silent.mp4 --codec h264 --crf 18 --concurrency 4 --bundle-cache=false)
if [[ -n "${BROWSER_EXECUTABLE:-}" ]]; then
  render_args+=(--browser-executable "$BROWSER_EXECUTABLE")
fi
if [[ "${SKIP_RENDER:-0}" != "1" ]]; then
  bunx remotion "${render_args[@]}"
fi

if [[ ! -f audio/voice.mp3 ]]; then
  echo "Missing audio/voice.mp3. Run bun run voice (Edge default), or scripts/make-voiceover.py with --engine caramel first." >&2
  exit 1
fi

python3 scripts/make-music.py out/music.wav
FILM_DURATION=$(python3 -c "import json; t=json.load(open('audio/voice-timing.json')); print(t['filmDuration'])")
FADE_START=$(python3 -c "import json; t=json.load(open('audio/voice-timing.json')); print(round(t['filmDuration']-1.5,3))")
if [[ "${SKIP_RENDER:-0}" == "1" ]]; then
  if [[ ! -f out/video-silent.mp4 ]]; then
    echo "SKIP_RENDER=1 needs out/video-silent.mp4; run render.sh without SKIP_RENDER." >&2
    exit 1
  fi
  SILENT_DURATION=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 out/video-silent.mp4)
  if ! python3 -c 'import sys; sys.exit(0 if abs(float(sys.argv[1])-float(sys.argv[2])) <= 0.05 else 1)' "$SILENT_DURATION" "$FILM_DURATION"; then
    echo "out/video-silent.mp4 is ${SILENT_DURATION}s, but audio timing is ${FILM_DURATION}s; rerun without SKIP_RENDER=1." >&2
    exit 1
  fi
fi
ffmpeg -y -hide_banner -loglevel error \
  -i out/video-silent.mp4 -i audio/voice.mp3 -i out/music.wav \
  -filter_complex "[1:a]aresample=48000,volume=1.0,apad=whole_dur=${FILM_DURATION},asplit=2[v][sc];[2:a]aresample=48000,volume=0.50,afade=t=in:st=0:d=0.8,afade=t=out:st=${FADE_START}:d=1.5[m0];[m0][sc]sidechaincompress=threshold=0.02:ratio=8:attack=10:release=220:makeup=1[m];[v][m]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=7[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 23 -tune animation -profile:v high -level 4.1 -pix_fmt yuv420p \
  -c:a aac -ar 48000 -ac 2 -b:a 128k -t "${FILM_DURATION}" -movflags +faststart "$OUTPUT_NAME"
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,sample_rate,channels -of default=nw=1 "$OUTPUT_NAME"
