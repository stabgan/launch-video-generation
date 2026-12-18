# OpenRouter MCP Multimodal — launch video v2

A **44.5-second, 7-scene** pastel product launch film for [OpenRouter MCP Multimodal](https://github.com/stabgan/openrouter-mcp-multimodal), built with Remotion, Caramel-2, Whisper QA and original synthesized music.

**Watch:** `openrouter-mcp-demo.mp4` — **3.8 MB**, 1920×1080, 30 fps, H.264/AAC, 44.5 s.  
**Poster:** `poster.png`  
**Narration:** `audio/voice.mp3` + `audio/voice.vtt`  
**Audio QA:** `audio/qa-report.json` — 17 clips, all `WER 0.000`.

## The seven scenes

| Time | Scene | What it shows |
| :--- | :--- | :--- |
| 0:00 | **Problem hook** | Five fragmented MCP/API-key pills collapse into one OpenRouter MCP Multimodal hub. |
| 0:05 | **Capabilities + config** | Eight modality cards, `19 sandboxed tools · 700+ models`, one-line `bunx` terminal and the `mcp.json` config. |
| 0:13 | **Agent workflow** | Authentic MCP host trace: `analyze_image` → `generate_image` → `generate_video` async job → poll → generation costs. |
| 0:19.5 | **Built on Bun** | `~17 ms` startup, the explicit `Before (Node.js / v5): 47 ms` baseline, and the four metrics in row-first order. |
| 0:25 | **Security** | Shield plus **exactly four** cards: sandboxed files, SSRF-guarded media, strict spend budgets, safe idempotent retries. |
| 0:30.6 | **Traction + availability** | `66,120+` downloads, true calendar-linear growth chart, Docker/npm/PyPI split, compact v6.1.1 registry row. |
| 0:38.1 | **Outro CTA** | One install command and one bold **Star on GitHub** CTA. No star-count callout, no micro-credit. |

## What changed from v1

- **60 s → 44.5 s**, **9 scenes → 7**.
- Cut the redundant stats slide and the mid-video star ask. There is now **one star CTA**, at the outro.
- Removed the `105 GitHub stars` callout from traction; the traction scene leads with downloads only.
- One tagline use as the hook payoff and one on the end card.
- Every install command is the unpinned `bunx @stabgan/openrouter-mcp-multimodal`; `v6.1.1` appears only in the status pill and release row.
- The downloads chart uses a true calendar-linear x-axis, `pathLength`-normalized line drawing, a separate area clip, and independent spring-scaled point dots.
- Captions are phrase-level, one at a time, driven by `CUES` frame ranges (`startFrame` / `endFrame`), with the bottom 135 px reserved for captions + progress.
- Terminal cards are light; the mcp.json card fills the right column; the scrolling marquee is gone.
- Security is exactly four cards, 1:1 with the narration.
- Audio is per-sentence Caramel-2 with an ASR gate and a 2-second music tail.

## Look

Pastel Editorial: Orchid Paper `#F8F2F7`, Aubergine Ink `#2B2145`, and balanced pastel blocks from Iris `#E3E7FF`, Sky `#DAF2FC`, Jade `#D9F5E8`, Butter `#FFEFC9`, Coral `#FFDDD2`, Rose `#FFDDEC`, Lilac `#EBE0FF` and Berry `#F4DFF9`. Poppins 850 headlines, Lora supporting text, light terminal cards, soft flat pastel forms and 12-frame crossfades.

See [RESEARCH.md](RESEARCH.md) for motion references and [AUDIO.md](AUDIO.md) for the full LUFS/ASR method.

## Rebuild

```bash
bun install --frozen-lockfile
bunx tsc --noEmit
BROWSER_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" bun run render
```

`render.sh` renders 1,335 frames at CRF 18, sizes the music bed to the voice timing, mixes music at about −18 dB under the voice, normalizes the final mix to −14 LUFS / −1.0 dBTP, and encodes H.264 High@4.1 CRF 23 with a 128 kbps stereo AAC track. The current master is 3.8 MB and measures −14.29 LUFS integrated, −2.53 dBTP true peak and 2.1 LU loudness range.

### Rebuild the voice

The narration uses [Caramel-2](https://github.com/naklecha/caramel-2), `caramel-2-female`, one take per sentence with up to four QA retries, plus a local Whisper Large v3 Turbo QA gate.

```bash
git clone --depth 1 https://github.com/naklecha/caramel-2.git /tmp/caramel-2
cd /tmp/caramel-2
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python -r requirements.txt
mkdir -p weights && cd weights
for f in config.json tokenizer.json vocoder.safetensors voices.safetensors model.safetensors; do
  curl -L --fail -C - -o "$f" "https://huggingface.co/naklecha/caramel-2/resolve/main/$f"
done
cd -

uv venv --python 3.12 /tmp/asr-venv
uv pip install --python /tmp/asr-venv/bin/python mlx-whisper word2number
mkdir -p /tmp/whisper-large-v3-turbo
for f in config.json weights.safetensors; do
  curl -L --fail -C - -o "/tmp/whisper-large-v3-turbo/$f" \
    "https://huggingface.co/mlx-community/whisper-large-v3-turbo/resolve/main/$f"
done

CARAMEL_REPO=/tmp/caramel-2 ASR_PYTHON=/tmp/asr-venv/bin/python \
  /tmp/caramel-2/.venv/bin/python scripts/make-voiceover.py --best-of 4 --force
```

`make-voiceover.py` reads `voiceover-lines.json` (`spokenText` for Caramel, `captions` for VTT/visuals), generates each sentence separately, trims to a −42 dBFS threshold, checks each clip with Whisper Large, retries up to four times when WER > 5% or a critical term is missing, compensates 1.641× with `atempo`, and writes `audio/voice.mp3`, `audio/voice.vtt`, `audio/voice-timing.json`, `audio/qa-report.json`, `src/cues.ts` and `src/timing.ts`. The current voice is 42.50 s, the film is 44.50 s, and `qa-report.json` shows 17 clips with all WER 0.000.

## Caption-free export

`showCaptions` is a composition prop, default `true`. For a clean version without burned-in captions, keep the `.vtt` sidecar:

```bash
bunx remotion render src/Root.tsx ProductDemo openrouter-mcp-demo-clean.mp4 \
  --props='{"showCaptions":false}' --bundle-cache=false
```

## Files

| Path | Purpose |
| :--- | :--- |
| `src/Demo.tsx` | Seven scenes, fixed chart, captions and star outro |
| `src/timing.ts` | Generated film duration + seven scene windows |
| `src/cues.ts` | Generated phrase-level caption frames |
| `src/metrics.ts` | Real 2026-12-17 download snapshots |
| `scripts/make-voiceover.py` | Caramel-2 + ASR gate + timing export |
| `scripts/asr_check.py` | Whisper WER + critical-term verification |
| `scripts/make-music.py` | Original music, sized to `filmDuration` |
| `audio/qa-report.json` | 17-clip ASR report, all WER 0.000 |
| `render.sh` | Render, mix, loudness and compression pipeline |
| `AUDIO.md` | LUFS, true peak, LRA, K-weighting and ASR notes |
| `RESEARCH.md` | Motion references and what we kept or rejected |

## Credits

Motion graphics and music are original code in this repo. Narration is generated locally with Caramel-2; its Apache-2.0 license and NOTICE apply to the model and its output. Poppins and Lora are bundled under the SIL Open Font License. The product logo belongs to the OpenRouter MCP Multimodal project.
