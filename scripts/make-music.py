#!/usr/bin/env python3
"""Synthesize the original 60-second electronic music bed used for the demo."""
import math
import random
import struct
import sys
import wave

out = sys.argv[1] if len(sys.argv) > 1 else "out/music.wav"
sr = 44100
secs = 60
n = sr * secs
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
for i in range(n):
    t = i / sr
    _, triad = chords[int(t / (beat * 4)) % 4]
    root = chords[int(t / (beat * 4)) % 4][0]
    ct = t % (beat * 4)
    env = min(1.0, ct / 0.35, (beat * 4 - ct) / 0.45, 1.0)
    pad = 0.0
    for j, f in enumerate([root * 0.5, root, *triad, triad[-1] * 2]):
        pad += math.sin(2 * math.pi * f * t + j * 0.7) * (0.055 if j else 0.045)
    pad *= 0.72 * max(0.0, env)
    ai = int(t / 0.15)
    af = arp[ai]
    at = t % 0.15
    pluck = math.sin(2 * math.pi * af * t) * math.exp(-at * 11) * 0.045
    kt = t % (beat * 2)
    kick = (
        math.sin(2 * math.pi * (58 * kt + 55 * kt * kt)) * math.exp(-kt * 22) * 0.20
        if kt < 0.16
        else 0.0
    )
    ht = t % (beat / 2)
    hat = noise[int(t * sr) % len(noise)] * math.exp(-ht * 130) * 0.045 if ht < 0.035 else 0.0
    sw = t % 7.2
    riser = math.sin(2 * math.pi * (200 + sw * 900) * t) * (sw / 0.6) * 0.025 if sw < 0.6 else 0.0
    value = (pad + pluck + kick + hat + riser) * max(0.0, min(1.0, t / 1.2, (secs - t) / 1.5, 1.0))
    samples += struct.pack("<h", int(max(-1.0, min(1.0, value)) * 30000))
with wave.open(out, "wb") as handle:
    handle.setnchannels(1)
    handle.setsampwidth(2)
    handle.setframerate(sr)
    handle.writeframes(samples)
print(f"Wrote {out}: {n} samples, {len(samples)} bytes")
