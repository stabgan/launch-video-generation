#!/usr/bin/env python3
"""Build the v2 voiceover: per-sentence Caramel-2, ASR QA, loudness and phrase timing."""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

DEMO = Path(__file__).resolve().parent.parent
FPS = 30
SR = 48000
SCENE_GAP = 0.45
SENTENCE_GAP = 0.35
LEAD = 0.20
TAIL = 0.30


def parse_args():
    parser = argparse.ArgumentParser()
    parser.add_argument('--engine', choices=('edge', 'caramel'), default='edge')
    parser.add_argument('--voice', default=None)
    parser.add_argument('--rate', default='+8%')
    parser.add_argument('--pitch', default='-4Hz')
    parser.add_argument('--best-of', type=int, default=1, choices=(1, 2, 3, 4))
    parser.add_argument('--steps', type=int, default=16)
    parser.add_argument('--tone', default='normal')
    parser.add_argument('--seed', type=int, default=697)
    parser.add_argument('--target', type=float, default=58.0, help='Voice target before the 2s music tail')
    parser.add_argument('--atempo', type=float, default=0.0, help='0 = fit to target')
    parser.add_argument('--force', action='store_true')
    parser.add_argument('--skip-qa', action='store_true', help='Offline emergency only')
    parser.add_argument('--qa-retries', type=int, default=4)
    parser.add_argument('--asr-python', default=os.environ.get('ASR_PYTHON', '/tmp/asr-venv/bin/python'))
    parser.add_argument('--asr-model', default=os.environ.get('ASR_MODEL', '/tmp/whisper-large-v3-turbo'))
    return parser.parse_args()


def split_sentences(text: str):
    return [part.strip() for part in re.split(r'(?<=[.!?])\s+', text.strip()) if part.strip()]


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
    start = max(0, active[0] * width - int(0.03 * sr))
    end = min(len(samples), (active[-1] + 1) * width + int(0.04 * sr))
    trimmed = samples[start:end].copy()
    rms, width = rms_frames(trimmed, sr)
    silent = rms < threshold
    keep_frames = max(1, int(0.22 / 0.02))
    max_frames = max(keep_frames, int(0.26 / 0.02))
    out = []
    cursor = 0
    i = 0
    while i < len(silent):
        if not silent[i]:
            i += 1
            continue
        j = i
        while j < len(silent) and silent[j]:
            j += 1
        out.append(trimmed[cursor : i * width])
        run_end = min(len(trimmed), j * width)
        if j - i <= max_frames:
            out.append(trimmed[i * width : run_end])
        else:
            mid = (i * width + run_end) // 2
            half = keep_frames * width // 2
            out.append(trimmed[max(i * width, mid - half) : min(run_end, mid + half)])
        cursor = run_end
        i = j
    out.append(trimmed[cursor:])
    result = np.concatenate(out).astype(np.float32)
    fade = min(len(result) // 2, int(0.020 * sr))
    if fade > 0:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
        result[:fade] *= ramp
        result[-fade:] *= ramp[::-1]
    return result


def normalize_clip(src: Path, dst: Path):
    filters = (
        'highpass=f=70,'
        'equalizer=f=220:t=q:w=1:g=-1.2,'
        'equalizer=f=3200:t=q:w=1:g=1.2,'
        'acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,'
        'alimiter=limit=0.95,'
        'loudnorm=I=-14:TP=-1.0:LRA=7'
    )
    subprocess.run([
        'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
        '-i', str(src), '-af', filters, '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s24le', str(dst),
    ], check=True)


def run_asr(args, path: Path, expected: str):
    if args.skip_qa:
        return {'wer': None, 'critical_missing': [], 'leading_filler': False, 'trailing_filler': False, 'text': '(skipped)', 'skipped': True}
    if not Path(args.asr_python).exists():
        raise SystemExit(f'ASR python missing: {args.asr_python}; use --skip-qa only offline')
    result = subprocess.run([
        args.asr_python, str(Path(__file__).with_name('asr_check.py')), str(path),
        '--expected', expected, '--model', args.asr_model,
    ], capture_output=True, text=True)
    if result.returncode != 0:
        raise SystemExit(f'ASR failed for {path}: {result.stderr[-800:]}')
    try:
        return json.loads(result.stdout)
    except json.JSONDecodeError as exc:
        raise SystemExit(f'ASR output was not JSON: {exc}: {result.stdout[:500]}')


def quality_ok(qa):
    if qa.get('skipped'):
        return True
    return (
        qa['wer'] <= 0.05
        and not qa['critical_missing']
        and not qa['leading_filler']
        and not qa['trailing_filler']
    )


def stamp(seconds: float):
    ms = int(round(seconds * 1000))
    return f'{ms // 3600000:02d}:{(ms // 60000) % 60:02d}:{(ms // 1000) % 60:02d}.{ms % 1000:03d}'


def write_vtt(cues, path: Path):
    lines = ['WEBVTT', '']
    for i, cue in enumerate(cues, 1):
        lines.extend([str(i), f"{stamp(cue['start'])} --> {stamp(cue['end'])}", cue['text'], ''])
    path.write_text('\n'.join(lines), encoding='utf-8')


def main():
    args = parse_args()
    sentence_gap = 0.20 if args.engine == 'caramel' else SENTENCE_GAP
    voice = args.voice or ('en-US-GuyNeural' if args.engine == 'edge' else 'caramel-2-female')
    retries = 1 if args.engine == 'edge' else args.qa_retries
    engine = None
    if args.engine == 'caramel':
        repo = Path(os.environ.get('CARAMEL_REPO', '/tmp/caramel-2'))
        sys.path.insert(0, str(repo))
        from caramel import CaramelEngine

    scenes = json.loads((DEMO / 'voiceover-lines.json').read_text(encoding='utf-8'))
    audio_dir = DEMO / 'audio'
    raw_dir = audio_dir / 'raw'
    clip_dir = audio_dir / 'clips'
    scene_dir = audio_dir / 'scenes'
    for directory in (raw_dir, clip_dir, scene_dir):
        directory.mkdir(parents=True, exist_ok=True)

    qa_rows = []
    final_passes = []
    scene_data = []
    scene_chunks = []
    raw_cursor = LEAD
    gap = np.zeros(int(sentence_gap * SR), dtype=np.float32)

    for scene_index, scene in enumerate(scenes):
        scene_id = scene['id']
        sentences = split_sentences(scene['spokenText'])
        clip_paths = []
        clip_durations = []
        for sentence_index, sentence in enumerate(sentences, 1):
            cache_key = f'{args.engine}|{voice}|{args.rate}|{args.pitch}|{args.seed}|{args.steps}|{args.tone}|{args.best_of}|{sentence}'
            cache_hash = hashlib.sha1(cache_key.encode('utf-8')).hexdigest()[:10]
            clip = clip_dir / f'{scene_id}-{sentence_index:02d}-{cache_hash}.wav'
            passed = False
            for attempt in range(retries):
                seed = args.seed + scene_index * 97 + sentence_index * 17 + attempt * 1009
                if args.force or attempt > 0 or not clip.exists():
                    trimmed = raw_dir / f'{scene_id}-{sentence_index:02d}-trim.wav'
                    if args.engine == 'edge':
                        raw_mp3 = raw_dir / f'{scene_id}-{sentence_index:02d}-a{attempt}.mp3'
                        raw_wav = raw_mp3.with_suffix('.wav')
                        edge_cmd = os.environ.get('EDGE_TTS_CMD', 'uvx edge-tts').split()
                        subprocess.run([
                            *edge_cmd, '--voice', voice, f'--rate={args.rate}', f'--pitch={args.pitch}',
                            '--no-progress', '-t', sentence, '--write-media', str(raw_mp3),
                        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                        subprocess.run([
                            'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
                            '-i', str(raw_mp3), '-ar', str(SR), '-ac', '1', str(raw_wav),
                        ], check=True)
                        samples, sr = sf.read(raw_wav, dtype='float32')
                        if sr != SR:
                            raise SystemExit(f'{raw_wav} is {sr} Hz, expected {SR}')
                        if samples.ndim > 1:
                            samples = samples.mean(axis=1)
                        sf.write(trimmed, trim_and_smooth(samples, sr), sr, subtype='PCM_24')
                        normalize_clip(trimmed, clip)
                        print(f'{scene_id} s{sentence_index} attempt {attempt + 1}: Edge {voice} {args.rate}', flush=True)
                    else:
                        if engine is None:
                            engine = CaramelEngine()
                        raw = raw_dir / f'{scene_id}-{sentence_index:02d}-a{attempt}.wav'
                        _, duration, elapsed = engine.generate(
                            sentence,
                            voice=voice,
                            seed=seed,
                            steps=args.steps,
                            style=args.tone,
                            best_of=args.best_of,
                            output=raw,
                        )
                        samples, sr = sf.read(raw, dtype='float32')
                        if sr != SR:
                            raise SystemExit(f'{raw} is {sr} Hz, expected {SR}')
                        if samples.ndim > 1:
                            samples = samples.mean(axis=1)
                        sf.write(trimmed, trim_and_smooth(samples, sr), sr, subtype='PCM_24')
                        normalize_clip(trimmed, clip)
                        print(f'{scene_id} s{sentence_index} attempt {attempt + 1}: {duration:.2f}s in {elapsed:.2f}s', flush=True)
                qa = run_asr(args, clip, sentence)
                skipped = qa.get('skipped', False)
                qa_rows.append({
                    'scene': scene_id,
                    'sentence': sentence_index,
                    'attempt': attempt + 1,
                    'seed': seed,
                    'wer': qa['wer'],
                    'missing': qa['critical_missing'],
                    'leading_filler': qa['leading_filler'],
                    'trailing_filler': qa['trailing_filler'],
                    'text': qa.get('text', ''),
                    'skipped': skipped,
                    'pass': (not skipped) and quality_ok(qa),
                })
                status = 'SKIP' if skipped else ('PASS' if quality_ok(qa) else 'FAIL')
                wer_label = 'skipped' if skipped else f'{qa["wer"]:.3f}'
                print(f'  QA {status} WER={wer_label} missing={qa["critical_missing"]} heard="{qa.get("text", "")[:90]}"', flush=True)
                if quality_ok(qa):
                    passed = True
                    break
            if not passed:
                raise SystemExit(f'ASR QA failed for {scene_id} sentence {sentence_index} after {retries} attempts')
            final_passes.append(not skipped)
            samples, sr = sf.read(clip, dtype='float32')
            if samples.ndim > 1:
                samples = samples.mean(axis=1)
            clip_paths.append(clip)
            clip_durations.append(len(samples) / sr)

        clip_timeline = []
        clip_cursor = raw_cursor
        for i, clip_duration in enumerate(clip_durations):
            clip_timeline.append((clip_cursor, clip_cursor + clip_duration))
            clip_cursor += clip_duration
            if i != len(clip_durations) - 1:
                clip_cursor += sentence_gap

        pieces = []
        for i, clip in enumerate(clip_paths):
            samples, sr = sf.read(clip, dtype='float32')
            if samples.ndim > 1:
                samples = samples.mean(axis=1)
            pieces.append(samples)
            if i != len(clip_paths) - 1:
                pieces.append(gap)
        scene_audio = np.concatenate(pieces).astype(np.float32)
        scene_path = scene_dir / f'{scene_id}.wav'
        sf.write(scene_path, scene_audio, SR, subtype='PCM_24')
        scene_duration = len(scene_audio) / SR
        scene_data.append({
            'id': scene_id,
            'raw_start': raw_cursor,
            'raw_end': raw_cursor + scene_duration,
            'captions': scene['captions'],
            'clips': clip_timeline,
        })
        scene_chunks.append(scene_audio)
        raw_cursor += scene_duration
        if scene_index != len(scenes) - 1:
            scene_chunks.append(np.zeros(int(SCENE_GAP * SR), dtype=np.float32))
            raw_cursor += SCENE_GAP

    lead = np.zeros(int(LEAD * SR), dtype=np.float32)
    tail = np.zeros(int(TAIL * SR), dtype=np.float32)
    combined = np.concatenate([lead, *scene_chunks, tail]).astype(np.float32)
    raw_total = len(combined) / SR
    sf.write(audio_dir / 'voice-precut.wav', combined, SR, subtype='PCM_24')

    atempo = args.atempo if args.atempo > 0 else raw_total / args.target
    if not 0.8 <= atempo <= 1.25:
        raise SystemExit(f'atempo {atempo:.3f} is outside the safe range')
    print(f'raw={raw_total:.2f}s atempo={atempo:.3f} voice_target={raw_total / atempo:.2f}s', flush=True)

    filters = (
        f'atempo={atempo:.5f},'
        'highpass=f=70,'
        'equalizer=f=220:t=q:w=1:g=-1.2,'
        'equalizer=f=3200:t=q:w=1:g=1.2,'
        'acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,'
        'alimiter=limit=0.95,'
        'loudnorm=I=-14:TP=-1.0:LRA=7'
    )
    wav_out = audio_dir / 'voice.wav'
    mp3_out = audio_dir / 'voice.mp3'
    subprocess.run([
        'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
        '-i', str(audio_dir / 'voice-precut.wav'),
        '-af', filters, '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s24le', str(wav_out),
    ], check=True)
    subprocess.run([
        'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
        '-i', str(wav_out), '-c:a', 'libmp3lame', '-b:a', '96k', '-ar', str(SR), '-ac', '1', str(mp3_out),
    ], check=True)

    voice_duration = raw_total / atempo
    film_duration = voice_duration + 2.0
    total_frames = int(round(film_duration * FPS))
    timing_scenes = []
    phrase_cues = []
    for index, scene in enumerate(scene_data):
        start = scene['raw_start'] / atempo
        end = scene['raw_end'] / atempo
        captions = scene['captions']
        phrases = []
        clips = scene.get('clips', [])
        if len(captions) == len(clips):
            for caption, (clip_start, clip_end) in zip(captions, clips):
                phrase_start = clip_start / atempo
                phrase_end = clip_end / atempo
                phrase = {
                    'text': caption,
                    'start': round(phrase_start, 3),
                    'end': round(phrase_end, 3),
                    'startFrame': int(round(phrase_start * FPS)),
                    'endFrame': int(round(phrase_end * FPS)),
                }
                phrases.append(phrase)
                phrase_cues.append(phrase)
        else:
            weights = [max(1, len(caption.split())) for caption in captions]
            total_weight = sum(weights)
            cursor = start
            for caption, weight in zip(captions, weights):
                phrase_end = cursor + (end - start) * weight / total_weight
                phrase = {
                    'text': caption,
                    'start': round(cursor, 3),
                    'end': round(phrase_end, 3),
                    'startFrame': int(round(cursor * FPS)),
                    'endFrame': int(round(phrase_end * FPS)),
                }
                phrases.append(phrase)
                phrase_cues.append(phrase)
                cursor = phrase_end
        visual_start = 0 if index == 0 else max(0, start - 0.10)
        visual_end = film_duration if index == len(scene_data) - 1 else (scene_data[index + 1]['raw_start'] / atempo) - 0.10
        timing_scenes.append({
            'id': scene['id'],
            'start': round(start, 3),
            'end': round(end, 3),
            'startFrame': int(round(start * FPS)),
            'endFrame': int(round(end * FPS)),
            'filmStartFrame': int(round(visual_start * FPS)),
            'filmEndFrame': int(round(visual_end * FPS)),
            'phrases': phrases,
        })

    payload = {
        'version': 2,
        'engine': args.engine,
        'voice': voice,
        'rate': args.rate if args.engine == 'edge' else None,
        'pitch': args.pitch if args.engine == 'edge' else None,
        'tone': args.tone if args.engine == 'caramel' else None,
        'fps': FPS,
        'atempo': round(atempo, 4),
        'duration': round(voice_duration, 3),
        'filmDuration': round(film_duration, 3),
        'totalFrames': total_frames,
        'qaPassed': all(final_passes) and len(final_passes) == sum(len(split_sentences(s['spokenText'])) for s in scenes),
        'qaClipCount': len(final_passes),
        'qa': qa_rows,
        'scenes': timing_scenes,
    }
    (audio_dir / 'voice-timing.json').write_text(json.dumps(payload, indent=2) + '\n', encoding='utf-8')
    (audio_dir / 'qa-report.json').write_text(json.dumps({'passed': payload['qaPassed'], 'rows': qa_rows}, indent=2) + '\n', encoding='utf-8')
    write_vtt(phrase_cues, audio_dir / 'voice.vtt')
    (DEMO / 'voiceover.txt').write_text('\n\n'.join(caption for scene in scenes for caption in scene['captions']) + '\n', encoding='utf-8')
    (DEMO / 'src' / 'cues.ts').write_text(
        'export const CUES: Array<{ start: number; end: number; startFrame: number; endFrame: number; text: string }> = '
        + json.dumps([{'start': p['start'], 'end': p['end'], 'startFrame': p['startFrame'], 'endFrame': p['endFrame'], 'text': p['text']} for p in phrase_cues], indent=2)
        + ';\n',
        encoding='utf-8',
    )
    windows = [
        {'id': s['id'], 'startFrame': s['filmStartFrame'], 'endFrame': s['filmEndFrame']}
        for s in timing_scenes
    ]
    windows[0]['startFrame'] = 0
    windows[-1]['endFrame'] = total_frames
    (DEMO / 'src' / 'timing.ts').write_text(
        f'export const TOTAL_FRAMES = {total_frames};\n'
        f'export const FPS = {FPS};\n'
        'export const SCENES: Array<{ id: string; startFrame: number; endFrame: number }> = '
        + json.dumps(windows, indent=2)
        + ';\n',
        encoding='utf-8',
    )
    print(f'QA passed={payload["qaPassed"]} clips={len(qa_rows)} voice={voice_duration:.2f}s film={film_duration:.2f}s frames={total_frames}', flush=True)
    print(f'wrote {mp3_out} ({mp3_out.stat().st_size // 1024} KB), {len(phrase_cues)} caption cues', flush=True)


if __name__ == '__main__':
    main()
