#!/usr/bin/env python3
"""Generate the female demo narration with Caramel-2, then trim, smooth, and mix it."""
import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

DEMO = Path(__file__).resolve().parent.parent


def parse_args():
    parser = argparse.ArgumentParser()
    parser.add_argument('--best-of', type=int, default=4, choices=(1, 2, 3, 4))
    parser.add_argument('--steps', type=int, default=16)
    parser.add_argument('--tone', default='normal')
    parser.add_argument('--seed', type=int, default=697)
    parser.add_argument('--atempo', type=float, default=0.0, help='0 = auto-fit to target duration')
    parser.add_argument('--target', type=float, default=59.0)
    parser.add_argument('--force', action='store_true')
    parser.add_argument('--raw-only', action='store_true')
    return parser.parse_args()


def rms_frames(samples: np.ndarray, sr: int, window_s: float = 0.02):
    width = max(1, int(sr * window_s))
    count = len(samples) // width
    frames = samples[: count * width].reshape(count, width)
    return np.sqrt(np.mean(frames * frames, axis=1)), width


def trim_and_smooth(samples: np.ndarray, sr: int) -> np.ndarray:
    rms, width = rms_frames(samples, sr)
    threshold = 10 ** (-42 / 20)
    active = np.where(rms >= threshold)[0]
    if len(active) == 0:
        return samples
    first = active[0]
    last = active[-1] + 1
    start = max(0, first * width - int(0.03 * sr))
    end = min(len(samples), last * width + int(0.04 * sr))
    trimmed = samples[start:end].copy()

    rms, width = rms_frames(trimmed, sr)
    silent = rms < threshold
    keep_frames = max(1, int(0.22 / 0.02))
    max_frames = max(keep_frames, int(0.26 / 0.02))
    out = []
    cursor = 0
    i = 0
    n = len(silent)
    while i < n:
        if not silent[i]:
            i += 1
            continue
        j = i
        while j < n and silent[j]:
            j += 1
        out.append(trimmed[cursor : i * width])
        run_end = min(len(trimmed), j * width)
        keep = min(keep_frames, max_frames) * width
        if j - i <= max_frames:
            out.append(trimmed[i * width : run_end])
        else:
            mid = (i * width + run_end) // 2
            half = keep // 2
            out.append(trimmed[max(i * width, mid - half) : min(run_end, mid + half)])
        cursor = run_end
        i = j
    out.append(trimmed[cursor:])
    result = np.concatenate(out).astype(np.float32)

    fade = min(len(result) // 2, int(0.012 * sr))
    if fade > 0:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
        result[:fade] *= ramp
        result[-fade:] *= ramp[::-1]
    return result


def write_vtt(items, cues, out_path: Path):
    def stamp(seconds: float):
        ms = int(round(seconds * 1000))
        return f'{ms // 3600000:02d}:{(ms // 60000) % 60:02d}:{(ms // 1000) % 60:02d}.{ms % 1000:03d}'

    lines = ['WEBVTT', '']
    for index, cue in enumerate(cues, 1):
        lines.extend([str(index), f"{stamp(cue['start'])} --> {stamp(cue['end'])}", cue['text'], ''])
    out_path.write_text('\n'.join(lines), encoding='utf-8')


def main():
    args = parse_args()
    repo = Path(os.environ.get('CARAMEL_REPO', '/tmp/caramel-2'))
    sys.path.insert(0, str(repo))
    from caramel import CaramelEngine

    lines = json.loads((DEMO / 'voiceover-lines.json').read_text(encoding='utf-8'))
    audio_dir = DEMO / 'audio'
    raw_dir = audio_dir / 'raw'
    raw_dir.mkdir(parents=True, exist_ok=True)

    engine = None
    raw_paths = []
    for i, line in enumerate(lines, 1):
        raw_path = raw_dir / f'line-{i:02d}.wav'
        raw_paths.append(raw_path)
        if raw_path.exists() and not args.force:
            print(f'have {raw_path.name}', flush=True)
            continue
        if engine is None:
            engine = CaramelEngine()
        path, duration, elapsed = engine.generate(
            line['speech'],
            voice='caramel-2-female',
            seed=args.seed + i * 17,
            steps=args.steps,
            style=args.tone,
            best_of=args.best_of,
            output=raw_path,
        )
        print(f'{i:02d} {duration:.2f}s -> {path.name} ({elapsed:.2f}s)', flush=True)

    if args.raw_only:
        return

    sr = 48000
    gap = np.zeros(int(0.26 * sr), dtype=np.float32)
    lead = np.zeros(int(0.30 * sr), dtype=np.float32)
    tail = np.zeros(int(0.40 * sr), dtype=np.float32)
    chunks = [lead]
    raw_cues = []
    cursor_s = len(lead) / sr
    for i, raw_path in enumerate(raw_paths):
        samples, file_sr = sf.read(raw_path, dtype='float32')
        if file_sr != sr:
            raise SystemExit(f'{raw_path} is {file_sr} Hz, expected {sr}')
        if samples.ndim > 1:
            samples = samples.mean(axis=1)
        samples = trim_and_smooth(samples, sr)
        duration = len(samples) / sr
        raw_cues.append((cursor_s, cursor_s + duration))
        chunks.append(samples)
        cursor_s += duration
        if i != len(raw_paths) - 1:
            chunks.append(gap)
            cursor_s += len(gap) / sr
    chunks.append(tail)
    combined = np.concatenate(chunks).astype(np.float32)
    raw_total = len(combined) / sr
    sf.write(audio_dir / 'voice-precut.wav', combined, sr, subtype='PCM_24')

    atempo = args.atempo if args.atempo > 0 else raw_total / args.target
    if not 0.5 <= atempo <= 2.0:
        raise SystemExit(f'atempo {atempo:.3f} is outside the safe range')
    print(f'raw={raw_total:.2f}s atempo={atempo:.3f} target={raw_total / atempo:.2f}s', flush=True)

    filters = (
        f'atempo={atempo:.5f},'
        'highpass=f=70,'
        'equalizer=f=220:t=q:w=1:g=-1.2,'
        'equalizer=f=3200:t=q:w=1:g=1.2,'
        'acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,'
        'alimiter=limit=0.95,'
        'loudnorm=I=-16:TP=-1.5:LRA=11'
    )
    wav_out = audio_dir / 'voice.wav'
    mp3_out = audio_dir / 'voice.mp3'
    subprocess.run([
        'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
        '-i', str(audio_dir / 'voice-precut.wav'),
        '-af', filters, '-ar', str(sr), '-ac', '1', '-c:a', 'pcm_s24le', str(wav_out),
    ], check=True)
    subprocess.run([
        'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
        '-i', str(wav_out), '-c:a', 'libmp3lame', '-b:a', '96k', '-ar', str(sr), '-ac', '1', str(mp3_out),
    ], check=True)

    cues = []
    for (raw_start, raw_end), line in zip(raw_cues, lines):
        cues.append({
            'start': round(raw_start / atempo, 3),
            'end': round(raw_end / atempo, 3),
            'text': line['caption'],
        })
    write_vtt(lines, cues, audio_dir / 'voice.vtt')
    (audio_dir / 'voice-timing.json').write_text(json.dumps({
        'voice': 'caramel-2-female',
        'tone': args.tone,
        'atempo': round(atempo, 4),
        'duration': round(raw_total / atempo, 3),
        'cues': cues,
    }, indent=2) + '\n', encoding='utf-8')
    (DEMO / 'voiceover.txt').write_text('\n\n'.join(line['caption'] for line in lines) + '\n', encoding='utf-8')
    (DEMO / 'src' / 'cues.ts').write_text(
        'export const CUES: Array<{ start: number; end: number; text: string }> = '
        + json.dumps(cues, indent=2)
        + ';\n',
        encoding='utf-8',
    )
    print(f'wrote {mp3_out} ({wav_out.stat().st_size // 1024} KB wav) and {len(cues)} cues', flush=True)


if __name__ == '__main__':
    main()
