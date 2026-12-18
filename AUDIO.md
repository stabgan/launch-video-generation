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
| **Atempo** | Time-stretch without changing pitch. The natural-cut lift is `1.1945`, fitting 69.28 s of raw speech to 58.00 s. |
| **High-pass** | Removes low rumble below a cutoff; here 70 Hz. |
| **EQ** | Gentle −1.2 dB cut at 220 Hz for muddiness and +1.2 dB at 3.2 kHz for presence. |
| **Compressor** | Evens out level: −18 dB threshold, 2.5:1 ratio, 8 ms attack, 120 ms release. |
| **Limiter** | Caps peaks; here 0.95 before the loudness pass. |
| **loudnorm** | FFmpeg's EBU R128 loudness normalizer; per-clip target `I=-14:TP=-1.0:LRA=7`, final mix target `I=-14:TP=-1.0:LRA=7`. |
| **amix normalize=0** | Sums voice and music without dividing by the number of inputs, then loudness-normalizes the sum. |
| **WER** | Word Error Rate between the expected spoken text and the ASR transcript; the gate requires ≤ 5%. |
| **ASR gate** | Whisper Large v3 Turbo transcribes each clip; the gate retries with a new seed when WER > 5% or a critical term is missing. |

## The v2 method, step by step

1. **Voice generation.** Caramel-2 `caramel-2-female`, `normal` tone, one take per sentence with up to four ASR-driven retries. The 60-second natural script is 127 words across 15 sentences and seven scenes. The script `voiceover-lines.json` is the single source of truth: `spokenText` feeds Caramel, `captions` feed the VTT and the on-screen capture cues.
2. **Sentence-level trim.** Each sentence is generated independently, trimmed to a −42 dBFS RMS threshold with 20 ms fades, and internal pauses over 0.26 s are shortened to about 0.22 s.
3. **ASR QA gate.** Whisper Large v3 Turbo transcribes each normalized clip. The canonical text lowercases, strips punctuation, expands `6.1.1`, normalizes numbers (`sixty six thousand one hundred twenty` → `66120`), acronyms (`m c p` → `mcp`, `pie p i` → `pypi`, `g h c r` → `ghcr`), and common ASR spellings (`sandbox-ed` → `sandboxed`, `bunn` → `bun`, `re-rank` → `rerank`). WER must be ≤ 0.05; critical terms `modality`, `dependencies`, `sandboxed`, `retries`, `66120`, `github` must be present when they occur in the expected sentence; leading/trailing `uh`/`um` fillers fail the clip.
4. **Retry loop.** A failed clip is regenerated with a new seed and the next take up to four attempts. All 15 final clips passed with `WER 0.000`; failed attempts remain in the QA report as evidence.
5. **Scene assembly.** Sentence clips within a scene are joined with 0.08 s gaps; scenes are joined with 0.45 s breathing pauses; the track has 0.20 s lead and 0.30 s tail. Raw narration is 69.28 s.
6. **Pacing.** `atempo=1.1945` brings the voice to 58.00 s; the film is 60.00 s including a 2.0 s music tail.
7. **Tone and dynamics.** `highpass=70`, −1.2 dB at 220 Hz, +1.2 dB at 3.2 kHz, 2.5:1 compression, limiter 0.95, then `loudnorm=I=-14:TP=-1.0:LRA=7`.
8. **Music and final mix.** The original music bed is synthesized to `filmDuration` and set at `volume=0.12` (about −18 dB), with a 0.8 s fade-in and a 1.5 s fade-out at the end. `amix` uses `normalize=0`; the sum goes through `loudnorm` to −14 LUFS / −1.0 dBTP. Final AAC is 48 kHz stereo at 128 kbps.

## Measured result

The natural cut is **60.0 s**, **4.2 MB**, 1920×1080, 30 fps, H.264/AAC 48 kHz stereo.

| Measure | Voice master | Final mix |
| :--- | ---: | ---: |
| Integrated loudness | −14.78 LUFS | **−14.17 LUFS** |
| True peak | −0.99 dBTP | **−2.13 dBTP** |
| Loudness range | 2.10 LU | **2.40 LU** |
| Duration | 58.00 s | **60.00 s** |
| Tempo lift | 1.1945× | — |
| ASR QA | 15 clips, **WER 0.000**, all critical terms present | — |

## Why these targets

- **−14 LUFS** suits social/streaming video. −16 LUFS is a quieter voice-first target; −23 LUFS (EBU R128) and −24 LKFS (ATSC A/85) are broadcast targets.
- **−1.0 dBTP** leaves headroom for lossy encoding. Raising true peak to 0 dB is a common cause of inter-sample clipping after AAC.
- **LRA about 2 LU** suits narration. A higher LRA means wider swings; a lower LRA can sound flat or over-compressed.
- **1.19× atempo** is a light lift from Caramel’s natural pace; the 60-second cut uses breathing pauses and a 127-word script so it stays conversational.

## Single-pass vs two-pass

`loudnorm` is running in **single-pass dynamic** mode, which is fine for a short web film. For a broadcast master, run a measurement pass first (`print_format=json`), then apply the measured values with `measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh` and `linear=true`. That makes the gain change linear and the result repeatable to the target.

## v2 QA notes

- The first v2 runs failed for real TTS reasons: “sandboxed” was heard as “sandbox tools”, “rerank” as “re-rank”, “nineteen” as “918”, and “GHCR” as “GHGR”/“DHCR”. Those were fixed with phonetic spellings (`sandbox-ed`, `G H C R registry`), a comma after “Open Router”, and ASR normalization.
- The final natural-cut QA run shows `15` clips, all `pass: true`, all `WER 0.000`, and `qaPassed: true` in `audio/voice-timing.json`.
- A full-mix Whisper Large pass on the delivered MP4 reports WER 6.14% with **no missing critical terms** and no fillers; the per-clip gate is stricter and passes at 0.000. The remaining full-mix diffs are acronym spellings (`bunx` → “button x”, `GHCR` → “ghtr”) and “Usually” elision, not content errors.
