# Launch Video Generation

A reusable toolkit for making launch videos: Remotion scenes, TTS voice, ASR quality control, original music, phrase captions, loudness mixing and compressed output.

The first case study is the **OpenRouter MCP Multimodal** launch film. The pipeline is generic; swap the script, scene components and metrics for any product.

## Reference film

**Watch:** `openrouter-mcp-demo.mp4` — **4.5 MB**, 1920×1080, 30 fps, H.264/AAC, 60 s.  
**Poster:** `poster.png`  
**Narration:** `audio/voice.mp3` + `audio/voice.vtt`  
**QA:** `audio/qa-report.json` — 32 clips, all `WER 0.000`.

### The male-voice cut

- **Voice:** `en-US-GuyNeural` — deeper US male, +8% rate, −4 Hz pitch.
- **Script:** 122 words / 32 short sentences / 33 caption cues.
- **Pauses:** **0.35 s** between sentences, **0.45 s** between scenes, 0.20 s lead, 0.30 s tail.
- **Timing:** 65.39 s raw → 1.1274× `atempo` → **58.0 s voice** + 2.0 s music tail = **60.0 s film**.
- **Final mix:** **−14.14 LUFS**, **−2.67 dBTP**, **1.50 LU**.
- **ASR QA:** 32 clips, all **WER 0.000**; full-mix ASR **WER 0.92%**, no missing critical terms.
- **Music:** original synthesized bed at **0.50 level** with **sidechain ducking** (8:1) so it is audible in pauses but stays under the voice.

The reference film has seven beats: problem hook, capabilities + config, authentic agent workflow, Bun speed proof, four security cards, traction + availability, and one star CTA.

| Time | Beat | What it shows |
| :--- | :--- | :--- |
| 0:00 | **Problem hook** | “Your agent needs chat, vision, audio, video. Five servers. Five API keys. Now, one.” |
| 0:06.5 | **Capabilities + config** | Eight modality cards, `19 sandboxed tools · 700+ models`, one-line `bunx` terminal and `mcp.json`. |
| 0:18.9 | **Agent workflow** | `analyze_image` → `generate_image` → `generate_video` async poll → generation costs. |
| 0:26.2 | **Built on Bun** | `~17 ms` startup, explicit `Before: 47 ms` baseline, four metrics in row-first order. |
| 0:34.6 | **Security** | Four cards: sandboxed files, SSRF-guarded media, strict spend budgets, safe idempotent retries. |
| 0:42.5 | **Traction + availability** | `66,120+` downloads, calendar-linear growth chart, Docker/npm/PyPI split, v6.1.1 registry row. |
| 0:51.2 | **Outro CTA** | One install command and one **Star on GitHub** CTA. |

## Generic pipeline

1. **Write the script.** Edit `voiceover-lines.json`: one `spokenText` and one `captions` array per scene. Keep sentences short; put one idea in each. See [docs/PUBLIC_SPEAKING.md](docs/PUBLIC_SPEAKING.md).
2. **Generate the voice.** `scripts/make-voiceover.py` supports `--engine edge` or `--engine caramel`. Edge defaults to `en-US-GuyNeural` at +8% / −4 Hz; Caramel defaults to `caramel-2-female`.
3. **Gate the audio.** Each sentence is trimmed, normalized to −14 LUFS / −1.0 dBTP, transcribed with Whisper Large v3 Turbo and checked for WER ≤ 5% plus critical terms. Failures retry with a new take.
4. **Write the music bed.** `scripts/make-music.py` reads `audio/voice-timing.json` and sizes the original music to `filmDuration`.
5. **Build the scenes.** `src/Demo.tsx` maps the generated `SCENES` and `CUES` to Remotion components. Replace the scene components and `src/metrics.ts` for a new product.
6. **Render and compress.** `render.sh` renders the silent film, mixes voice + music, loudness-normalizes and encodes H.264/AAC with fast-start.

## Rebuild the reference film

```bash
bun install --frozen-lockfile
bunx tsc --noEmit
BROWSER_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" bun run render
```

`render.sh` renders 1,800 frames at CRF 18, synthesizes the music to the voice timing, mixes music at about −18 dB under the voice, normalizes to −14 LUFS / −1.0 dBTP and encodes H.264 High@4.1 CRF 23 with 128 kbps stereo AAC.

### Rebuild the male voice

```bash
# voice + ASR tools
uv venv --python 3.12 /tmp/asr-venv
uv pip install --python /tmp/asr-venv/bin/python mlx-whisper word2number

# Whisper Large v3 Turbo (MLX)
mkdir -p /tmp/whisper-large-v3-turbo
for f in config.json weights.safetensors; do
  curl -L --fail -C - -o "/tmp/whisper-large-v3-turbo/$f" \
    "https://huggingface.co/mlx-community/whisper-large-v3-turbo/resolve/main/$f"
done

# Edge TTS male + ASR gate + timing export
uv run --with numpy --with soundfile scripts/make-voiceover.py \
  --engine edge --voice en-US-GuyNeural --rate +8% --pitch=-4Hz --force

# mix the final master
SKIP_RENDER=1 ./render.sh
```

`make-voiceover.py` writes `audio/voice.mp3`, `audio/voice.wav`, `audio/voice.vtt`, `audio/voice-timing.json`, `audio/qa-report.json`, `src/cues.ts` and `src/timing.ts`.

To use Caramel-2 instead:

```bash
CARAMEL_REPO=/tmp/caramel-2 python3 scripts/make-voiceover.py \
  --engine caramel --voice caramel-2-female --target 58.0 --force
```

## Marketing the film

See [docs/MARKETING.md](docs/MARKETING.md) for the 2026 platform study: X, LinkedIn, Instagram and WhatsApp specs, 60 s/30 s/15 s cut strategy, ready-to-post copy, launch calendar, paid test budgets and decision rules.

## Caption-free export

`showCaptions` is a composition prop, default `true`:

```bash
bunx remotion render src/Root.tsx ProductDemo launch-video-clean.mp4 \
  --props='{"showCaptions":false}' --bundle-cache=false
```

## Files

| Path | Purpose |
| :--- | :--- |
| `voiceover-lines.json` | Script: `spokenText` + phrase captions per scene |
| `scripts/make-voiceover.py` | Edge/Caramel TTS, ASR gate, loudness and frame timing |
| `scripts/asr_check.py` | Whisper WER + critical-term verification |
| `scripts/make-music.py` | Original music, sized to `filmDuration` |
| `src/Demo.tsx` | Reference seven-scene Remotion film |
| `src/Root.tsx` | Composition and bundled Poppins/Lora fonts |
| `src/timing.ts` | Generated scene windows + total frames |
| `src/cues.ts` | Generated phrase-level caption frames |
| `src/metrics.ts` | Reference product download snapshots |
| `render.sh` | Render, mix, loudness and compression pipeline |
| `docs/PUBLIC_SPEAKING.md` | Launch-video and public-speaking principles |
| `docs/MARKETING.md` | Platform study, copy bank, calendar, paid test plan and metrics |
| `AUDIO.md` | LUFS, true peak, LRA and ASR notes |
| `RESEARCH.md` | Motion references, speed baseline and pacing notes |

## Credits

Motion graphics, music and pipeline code are original in this repo. The reference film uses Microsoft Edge TTS `en-US-GuyNeural` for narration and MLX Whisper Large v3 Turbo for QA. Caramel-2 remains supported under its Apache-2.0 license and NOTICE. Poppins and Lora are bundled under the SIL Open Font License.
