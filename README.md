# OpenRouter MCP Multimodal — launch video

A 60-second pastel product film for [OpenRouter MCP Multimodal](https://github.com/stabgan/openrouter-mcp-multimodal), built with Remotion, Caramel-2 and original synthesized music.

**Watch:** `openrouter-mcp-demo.mp4` — 5.3 MB, 1920×1080, 30 fps, H.264/AAC, 60 s.  
**Poster:** `poster.png`  
**Narration:** `audio/voice.mp3` + `audio/voice.vtt`

## What the film says

- Every model. Every modality. One MCP server.
- 19 sandboxed tools, 700+ models, one clean install.
- 66,120 all-time downloads and 105 GitHub stars.
- A GitHub star call-out at 0:21 and again on the final card.
- Built on Bun: 0 runtime dependencies, ~17 ms startup, 56 KB entry point.
- Secure by design: sandboxed files, SSRF-guarded media, strict spend budgets, safe retries, durable async jobs.
- v6.1.1 is available on npm, PyPI, Docker Hub and GHCR.

## Look and motion

The launch-film system uses warm porcelain `#F7F2EA`, deep ink `#1C1B19`, and a muted pastel range: terracotta, blush, sage, powder blue, soft lilac and butter. Large Poppins 850 headlines carry the spot; Lora handles supporting text. A slow glass-orb and aurora backdrop links the scenes, while soft glass panels, rounded shapes and cross-fades keep the motion gentle.

- **0:00** Hero — 3.5 s
- **0:03.5** One server, every capability — 8.5 s
- **0:12** 19 tools / 700+ models / 1 install — 4.4 s
- **0:16.4** 66,120 downloads over time + GitHub stars — 9.6 s
- **0:26** One interface, every modality — 6.1 s
- **0:32** Built on Bun, born lean — 7.1 s
- **0:39.2** Trust is a feature — 7.5 s
- **0:46.7** v6.1.1 release card — 6 s
- **0:52.7** Install + star the repo — 7.3 s

The download chart uses real cumulative data from the project's metrics history. See [RESEARCH.md](RESEARCH.md) for the motion references and [AUDIO.md](AUDIO.md) for the LUFS and voice pipeline.

## Rebuild

```bash
bun install --frozen-lockfile
BROWSER_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" bun run render
```

`render.sh` renders the 1,800-frame silent film at CRF 18, synthesizes the original music bed, mixes voice and music, normalizes to −16 LUFS and encodes the final H.264/AAC MP4 at CRF 25 with fast-start for the web. The current 60 s master is 5.3 MB, down from the first 13.5 MB cut; the final mix measures −16.21 LUFS integrated, −4.0 dBTP true peak and 2.3 LU loudness range.

`BROWSER_EXECUTABLE` is optional; Remotion downloads its own headless browser when omitted.

### Rebuild the voiceover

The narration uses [Caramel-2](https://github.com/naklecha/caramel-2), `caramel-2-female` with the `normal` tone and four-take selection. The model runs locally on Apple Silicon; weights are not stored in this repo.

```bash
git clone https://github.com/naklecha/caramel-2.git /tmp/caramel-2
cd /tmp/caramel-2
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python -r requirements.txt
.venv/bin/hf download naklecha/caramel-2 config.json tokenizer.json model.safetensors vocoder.safetensors voices.safetensors --local-dir weights
cd -

CARAMEL_REPO=/tmp/caramel-2 /tmp/caramel-2/.venv/bin/python scripts/make-voiceover.py --best-of 4 --force
```

`make-voiceover.py` generates `voiceover-lines.json` as short lines, trims edges, shortens long internal pauses to 0.22 s, adds 0.26 s between lines, applies a small 1.05× `atempo` lift, EQ/compression, and loudness normalization. It writes `audio/voice.mp3`, `audio/voice.vtt`, `audio/voice-timing.json`, `src/cues.ts` and `voiceover.txt`. The current track is 59.0 s and measures about −16.3 LUFS integrated, −1.47 dBTP true peak and 1.9 LU loudness range; a second loudness pass reports −16.16 LUFS, −1.50 dBTP and 1.7 LU.

## Files

| Path | Purpose |
| :--- | :--- |
| `src/Demo.tsx` | All scenes, chart, call-outs and motion |
| `src/Root.tsx` | Remotion composition and bundled Poppins/Lora fonts |
| `src/metrics.ts` | Real 2026-12-17 download and star snapshots |
| `src/cues.ts` | Generated caption timings |
| `scripts/make-voiceover.py` | Caramel-2 narration + pause smoothing + loudness pass |
| `scripts/make-music.py` | Original music-bed synthesizer |
| `render.sh` | Render, mix and compress pipeline |
| `AUDIO.md` | LUFS, true peak, LRA, K-weighting and mix notes |
| `RESEARCH.md` | Motion references and what we kept or rejected |

## Music and credits

Motion graphics and music are original code in this repository. The narration is generated locally with Caramel-2; its Apache-2.0 license and NOTICE apply to the model and its output. Poppins and Lora are bundled under the SIL Open Font License. The product logo belongs to the OpenRouter MCP Multimodal project.
