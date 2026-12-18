# Audio and loudness notes

## LUFS in one paragraph

**LUFS** means *Loudness Units relative to Full Scale*. It is a standardized measure of how loud a program sounds to a listener, not how high its sample peaks are. It comes from **ITU-R BS.1770** and the **EBU R128** practice for broadcast and streaming. One LU is one decibel of perceived loudness. The measurement is **K-weighted** to approximate human hearing, averaged over the program, and **gated** so silence and very quiet passages do not drag the number down. For spoken-word video, **−16 LUFS integrated** is a good voice-forward target: platforms that normalize (YouTube, Spotify and Apple Music sit around −14 to −16 LUFS) do not have to push it hard, and dialogue stays clear over music.

## Terms used in this pipeline

| Term | Meaning |
| :--- | :--- |
| **LUFS** | Integrated loudness over the whole program, K-weighted and gated. Also written **LKFS** in ATSC practice. |
| **Integrated loudness** | One number for the entire piece. It is not the peak and not a simple RMS average. |
| **Momentary loudness** | Loudness over a 400 ms window; useful for watching sudden jumps. |
| **Short-term loudness** | Loudness over a 3 s window; the basis of loudness range. |
| **K-weighting** | A high-shelf plus a high-pass filter that approximates how people hear different frequencies. |
| **Gating** | Ignores silence and quiet passages below an absolute and relative threshold, so pauses do not make the program look quieter. |
| **True peak (dBTP)** | Estimated peak *between* samples, not just the highest sample. Keeps the audio from clipping after AAC/MP3 encoding. |
| **LRA** | Loudness range in LU: the spread between quiet and loud short-term passages. Lower means more consistent. |
| **Atempo** | Time-stretch without changing pitch. `atempo=1.052` makes speech 5.2% faster while preserving the voice. |
| **High-pass** | Removes low rumble below a cutoff; here 70 Hz. |
| **EQ** | Here a gentle −1.2 dB cut at 220 Hz for muddiness and +1.2 dB at 3.2 kHz for presence. |
| **Compressor** | Evens out level: −18 dB threshold, 2.5:1 ratio, 8 ms attack, 120 ms release. |
| **Limiter** | Caps peaks; here 0.95 before the loudness pass. |
| **loudnorm** | FFmpeg's EBU R128 loudness normalizer; here target `I=-16:TP=-1.5:LRA=11`. |
| **amix normalize=0** | Sums voice and music without dividing by the number of inputs, then loudness-normalizes the sum. |

## The method, step by step

1. **Voice generation.** Caramel-2, `caramel-2-female`, `normal` tone, four takes per line (`best-of 4`). Short lines reduce Caramel's long-text error rate. The generated track is 48 kHz mono.
2. **Pause and edge control.** Leading and trailing silence is trimmed. Long internal pauses over 0.26 s are shortened to about 0.22 s; lines are joined with 0.26 s gaps, plus 0.30 s lead and 0.40 s tail. This keeps the delivery smooth without removing breaths.
3. **Pacing.** The assembled narration is 62.07 s before tempo; `atempo=1.052` brings it to 59.0 s, a gentle 5% lift that keeps the pitch. It is not a chipmunk-style speed-up.
4. **Tone and dynamics.** `highpass=70`, a small 220 Hz cut, a small 3.2 kHz lift, a 2.5:1 compressor, a limiter at 0.95, then `loudnorm=I=-16:TP=-1.5:LRA=11`.
5. **Music mix.** The original music bed sits at `volume=0.18` under the voice, with a 1.2 s fade-in and 1.4 s fade-out at 58.6 s. `amix` uses `normalize=0`; the sum goes through `loudnorm` to −16 LUFS, true peak −1.5 dBTP. The final AAC track is 48 kHz stereo at 128 kbps.

## Measured result

The current `audio/voice.mp3` is **59.0 s** and **692 KB** (96 kbps mono). Its measured values are approximately:

| Measure | Value |
| :--- | ---: |
| Integrated loudness | −16.3 LUFS |
| True peak | −1.47 dBTP |
| Loudness range | 1.9 LU |
| Duration | 58.98 s |
| Tempo lift | 1.052× |

A second `loudnorm` pass on the same file reports −16.16 LUFS, −1.50 dBTP and 1.7 LU, which confirms it is already inside the target window.

## Why these targets

- **−16 LUFS** keeps voice-forward content clear without sounding compressed. −14 LUFS is common for music-first streaming; −23 LUFS (EBU R128) and −24 LKFS (ATSC A/85) are broadcast targets.
- **−1.5 dBTP** leaves headroom for lossy encoding. Raising true peak to 0 dB is a common cause of inter-sample clipping after AAC.
- **LRA about 1–3 LU** suits narration. A higher LRA means wider swings; a lower LRA can sound flat or over-compressed.
- **1.05× atempo** is a small lift from Caramel's natural pace; much higher values start to sound rushed.

## Single-pass vs two-pass

`loudnorm` is running in **single-pass dynamic** mode here, which is fine for a short web film. For a broadcast master, run a measurement pass first (`print_format=json`), then apply the measured values with `measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh` and `linear=true`. That makes the gain change linear and the result repeatable to the target.
