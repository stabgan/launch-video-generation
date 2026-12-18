#!/usr/bin/env python3
"""Synthesize the original music bed, sized to the voice timing."""
import json
import math
import random
import struct
import sys
import wave
from pathlib import Path

DEMO = Path(__file__).resolve().parent.parent
out = Path(sys.argv[1]) if len(sys.argv) > 1 else DEMO / 'out' / 'music.wav'
timing = json.loads((DEMO / 'audio' / 'voice-timing.json').read_text(encoding='utf-8'))
secs = float(timing.get('filmDuration', timing.get('duration', 41.5) + 2.0))
sr = 48000
n = int(round(sr * secs))
chords = [
    (110.0, [220.0, 261.63, 329.63]),
    (87.31, [174.61, 220.0, 261.63]),
    (130.81, [261.63, 329.63, 392.0]),
    (98.0, [196.0, 246.94, 293.66]),
]
beat = 0.6
arp = []
for i in range(int(secs / 0.15)):
    t = i * 0.15
    _, triad = chords[int(t / (beat * 4)) % 4]
    arp.append(triad[(i * 2) % len(triad)] * (2 if i % 2 else 1))
random.seed(42)
noise = [random.uniform(-1, 1) for _ in range(2048)]
samples = bytearray()
fade_start = secs - 1.5
for i in range(n):
    t = i / sr
    chord_index = int(t / (beat * 4)) % 4
    root, triad = chords[chord_index]
    ct = t % (beat * 4)
    env = min(1.0, ct / 0.35, (beat * 4 - ct) / 0.45, 1.0)
    pad = 0.0
    for j, f in enumerate([root * 0.5, root, *triad, triad[-1] * 2]):
        pad += math.sin(2 * math.pi * f * t + j * 0.7) * (0.055 if j else 0.045)
    pad *= 0.72 * max(0.0, env)
    ai = min(len(arp) - 1, int(t / 0.15))
    af = arp[ai]
    at = t % 0.15
    pluck = math.sin(2 * math.pi * af * t) * math.exp(-at * 11) * 0.045
    pulse_lift = 0.35 + 0.65 * max(0.0, min(1.0, (t - 5.0) / 4.0))
    kt = t % (beat * 2)
    kick = (
        math.sin(2 * math.pi * (58 * kt + 55 * kt * kt)) * math.exp(-kt * 22) * 0.16 * pulse_lift
        if kt < 0.16
        else 0.0
    )
    ht = t % (beat / 2)
    hat = noise[int(t * sr) % len(noise)] * math.exp(-ht * 130) * 0.035 * pulse_lift if ht < 0.035 else 0.0
    sw = t % 7.2
    riser = math.sin(2 * math.pi * (200 + sw * 900) * t) * (sw / 0.6) * 0.022 if sw < 0.6 else 0.0
    intro = max(0.0, min(1.0, t / 5.0))
    tone = 1.0 + (0.0 if t < fade_start else -0.25)
    tail = math.exp(-(t - fade_start) / 0.45) if t > fade_start else 1.0
    value = (pad * (0.55 + 0.45 * intro) + pluck + kick + hat + riser) * tone * tail
    value = max(-1.0, min(1.0, value))
    samples += struct.pack('<h', int(value * 30000))
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), 'wb') as handle:
    handle.setnchannels(1)
    handle.setsampwidth(2)
    handle.setframerate(sr)
    handle.writeframes(samples)
print(f'Wrote {out}: {secs:.2f}s, {n} samples, {len(samples)} bytes')
