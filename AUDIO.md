# Audio, loudness and ASR QA notes

## LUFS in one paragraph

**LUFS** means *Loudness Units relative to Full Scale*. It is a standardized measure of how loud a program sounds to a listener, not how high its sample peaks are. It comes from **ITU-R BS.1770** and the **EBU R128** practice for broadcast and streaming. One LU is one decibel of perceived loudness. The measurement is **K-weighted** to approximate human hearing, averaged over the program, and **gated** so silence and very quiet passages do not drag the number down. This film targets **−14 LUFS integrated** with **−1.0 dBTP true peak**, a common voice-forward target for social and streaming video.

## Terms used in this pipeline

| Term | Meaning |
| :--- | :--- |
| **LUFS** | Integrated loudness over the whole program, K-weighted and gated. Also written **LKFS** in ATSC practice. |
| **Integrated loudness** | One number for the entire piece. It is not the peak and not a simple RMS average. |
| **Momentary loudness** | Loudness over a 400 ms window; useful for watching sudden jumps. |
| **Short-term loudness** | Loudness over a 3 s window; the basis of loudness range. |
| **K-weighting** | A high-shelf plus a high-pass filter that approximates how people hear different frequencies. |
| **Gating** | Ignores silence and quiet passages below an absolute and relative threshold, so pauses do not make the program look quieter. |
| **True peak (dBTP)** | Estimated peak *between* samples, not just the highest sample. Keeps audio from clipping after AAC/MP3 encoding. |
| **LRA** | Loudness range in LU: the spread between quiet and loud short-term passages. Lower means more consistent. |
| **Atempo** | Time-stretch without changing pitch. The male cut uses `1.1274`, fitting 65.39 s of raw speech to 58.00 s. |
| **High-pass** | Removes low rumble below a cutoff; here 70 Hz. |
| **EQ** | Gentle −1.2 dB cut at 220 Hz for muddiness and +1.2 dB at 3.2 kHz for presence. |
| **Compressor** | Evens out level: −18 dB threshold, 2.5:1 ratio, 8 ms attack, 120 ms release. |
| **Limiter** | Caps peaks; here 0.95 before the loudness pass. |
| **loudnorm** | FFmpeg's EBU R128 loudness normalizer; per-clip target `I=-14:TP=-1.0:LRA=7`, final mix target `I=-14:TP=-1.0:LRA=7`. |
| **amix normalize=0** | Sums voice and music without dividing by the number of inputs, then loudness-normalizes the sum. |
| **Sidechain ducking** | Music is compressed by the voice signal (8:1) so it lifts in pauses and stays under narration. |
| **WER** | Word Error Rate between the expected spoken text and the ASR transcript; the gate requires ≤ 5%. |
| **ASR gate** | Whisper Large v3 Turbo transcribes each clip; the gate retries when WER > 5% or a critical term is missing. |

## The male-voice method, step by step

1. **Voice selection.** The reference cut uses Microsoft Edge TTS **`en-US-GuyNeural`** — a deeper US male voice — at **+8% rate** and **−4 Hz pitch**. Caramel-2 remains supported via `--engine caramel`.
2. **Script and sentence split.** `voiceover-lines.json` is the single source of truth: `spokenText` feeds the TTS, `captions` feed the VTT and on-screen cues. The male cut is **122 words / 32 short sentences / 33 captions**.
3. **Per-sentence generation.** Each sentence is generated separately, trimmed to a −42 dBFS RMS threshold with 20 ms fades, and normalized to −14 LUFS / −1.0 dBTP. No sentence is glued directly to the next one.
4. **Real pauses.** The script is assembled with **0.35 s between sentences**, **0.45 s between scenes**, **0.20 s lead** and **0.30 s tail**. The pauses are written into the audio, not implied by punctuation alone.
5. **ASR QA gate.** Whisper Large v3 Turbo transcribes each normalized clip. The canonical text lowercases, strips punctuation, expands `6.1.1`, normalizes numbers (`sixty six thousand one hundred twenty` → `66120`), units (`17ms` → `17 millisecond`), acronyms (`m c p` → `mcp`, `pie p i` → `pypi`, `g h c r` → `ghcr`) and common spellings (`sandbox-ed` → `sandboxed`, `bunn` → `bun`, `re-rank` → `rerank`). WER must be ≤ 0.05; critical terms `modality`, `dependencies`, `sandboxed`, `retries`, `66120`, `github` must be present when they occur in the expected sentence.
6. **Retry loop.** A failed clip is regenerated with a new take up to four attempts. The final male cut passes all **32 clips at WER 0.000**.
7. **Pacing.** Raw narration is 65.39 s; `atempo=1.1274` brings it to **58.00 s**; the film is **60.00 s** including a 2.0 s music tail.
8. **Tone and dynamics.** `highpass=70`, −1.2 dB at 220 Hz, +1.2 dB at 3.2 kHz, 2.5:1 compression, limiter 0.95, then `loudnorm=I=-14:TP=-1.0:LRA=7`.
9. **Music and final mix.** The original music bed is synthesized to `filmDuration` and set at `volume=0.50`, then sidechain-ducked under the voice (`sidechaincompress`: threshold 0.02, ratio 8:1, attack 10 ms, release 220 ms). It fades in over 0.8 s and out over 1.5 s. `amix` uses `normalize=0`; the sum goes through `loudnorm` to −14 LUFS / −1.0 dBTP. Final AAC is 48 kHz stereo at 128 kbps.

## Measured result

The male-voice master is **60.0 s**, **4.5 MB**, 1920×1080, 30 fps, H.264/AAC 48 kHz stereo.

| Measure | Voice master | Final mix |
| :--- | ---: | ---: |
| Integrated loudness | −14.76 LUFS | **−14.14 LUFS** |
| True peak | −0.99 dBTP | **−2.67 dBTP** |
| Loudness range | 1.70 LU | **1.50 LU** |
| Duration | 58.00 s | **60.00 s** |
| Tempo lift | 1.1274× | — |
| ASR QA | 32 clips, **WER 0.000**, all critical terms present | — |

## Why these targets

- **−14 LUFS** suits social/streaming video. −16 LUFS is a quieter voice-first target; −23 LUFS (EBU R128) and −24 LKFS (ATSC A/85) are broadcast targets.
- **−1.0 dBTP** leaves headroom for lossy encoding. Raising true peak to 0 dB is a common cause of inter-sample clipping after AAC.
- **LRA about 2 LU** suits narration. A higher LRA means wider swings; a lower LRA can sound flat or over-compressed.
- **1.12× atempo** is a light lift from the US male voice; the 0.35 s sentence pauses and 0.45 s scene pauses keep the 60-second cut conversational.
- **Edge Guy at +8% / −4 Hz** gives the film a lower, more authoritative register and avoids the accent/modulation issues of the earlier female read.

## Single-pass vs two-pass

`loudnorm` is running in **single-pass dynamic** mode, which is fine for a short web film. For a broadcast master, run a measurement pass first (`print_format=json`), then apply the measured values with `measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh` and `linear=true`. That makes the gain change linear and the result repeatable to the target.

## QA notes

- Edge TTS is deterministic; a failed line is not fixed by re-rolling the same voice. The gate therefore normalizes units (`17ms` → `17 millisecond`) and common acronym spellings rather than hiding a pronunciation error.
- The 32 final clips all return `pass: true` and `WER 0.000` in `audio/qa-report.json`.
- The 0.35 s sentence gap and 0.45 s scene gap are deliberate. Shortening them is what made the earlier 44.5 s cut sound rushed.
- A full-mix Whisper Large pass on the delivered MP4 reports **WER 0.92%**, **no missing critical terms** and no fillers; the per-clip gate is 0.000.
- “Sandboxed tools” blurred the `-ed` in Edge TTS. The reference line is now **“Nineteen tools. All sandboxed.”** and the security line is **“Sandboxed files.”**; both transcribe as “sandboxed” at WER 0.000.
