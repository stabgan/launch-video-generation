#!/usr/bin/env python3
"""Transcribe one clip and report WER plus critical-term checks as JSON."""
import argparse
import json
import re
from pathlib import Path

import mlx_whisper
from word2number import w2n

CRITICAL = ['modality', 'dependencies', 'sandboxed', 'retries', '66120', 'github']
NUMBER_WORDS = (
    'nineteen|seventeen|fourteen|thirteen|fifteen|sixteen|eighteen|eleven|twelve|'
    'twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|'
    'zero|one|two|three|four|five|six|seven|eight|nine|ten|and'
)
NUM_RE = re.compile(
    r'\b(?:(?:' + NUMBER_WORDS + r')(?:\s+(?:' + NUMBER_WORDS + r'))*)\b', re.I
)
ACRONYMS = [
    (r'\bm\s+c\s+p\b', 'mcp'),
    (r'\ba\s+p\s+i\b', 'api'),
    (r'\bs\s+s\s+r\s+f\b', 'ssrf'),
    (r'\bn\s+p\s+m\b', 'npm'),
    (r'\bg\s+h\s+c\s+r\b', 'ghcr'),
    (r'\bpie\s+p\s+i\b', 'pypi'),
    (r'\bbun\s+x\b', 'bunx'),
    (r'\ba\s+sync\b', 'async'),
    (r'\bopen\s+router\b', 'openrouter'),
    (r'\bmulti\s+modal\b', 'multimodal'),
    (r'\bsand\s+boxed\b', 'sandboxed'),
    (r'\bre\s+rank(?:ed|ing)?\b', 'rerank'),
    (r'\bbunn\b', 'bun'),
]


def canonical(text: str) -> str:
    s = text.lower().replace('—', ' ').replace('–', ' ').replace('-', ' ')
    s = re.sub(r'\s+', ' ', s).strip().replace(',', '')
    s = s.replace('six point one point one', '6.1.1')
    s = s.replace('6.1.1', ' vdot ')
    s = re.sub(r'[^a-z0-9\s]', ' ', s)
    s = s.replace(' vdot ', '6.1.1')
    s = re.sub(r'\bsandbox\s+ed\b', 'sandboxed', s)
    for pattern, replacement in ACRONYMS:
        s = re.sub(pattern, replacement, s)

    def number(match):
        phrase = re.sub(r'\s+', ' ', match.group(0).strip())
        try:
            return str(w2n.word_to_num(phrase))
        except Exception:
            return phrase

    s = NUM_RE.sub(number, s)
    s = re.sub(r'\b(\d{1,3}) (\d{3})\b', r'\1\2', s)
    s = re.sub(r'\b(\d+)\s*ms\b', r'\1 millisecond', s, flags=re.I)
    s = re.sub(r'\b(\d+)\s*kb\b', r'\1 kilobyte', s, flags=re.I)
    s = re.sub(r'\band\b', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def wer(reference: str, hypothesis: str) -> float:
    r = reference.split()
    h = hypothesis.split()
    if not r:
        return 0.0 if not h else 1.0
    prev = list(range(len(h) + 1))
    for i, rw in enumerate(r, 1):
        cur = [i]
        for j, hw in enumerate(h, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (rw != hw)))
        prev = cur
    return prev[-1] / len(r)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('audio')
    parser.add_argument('--expected', required=True)
    parser.add_argument('--model', default='/tmp/whisper-small-mlx')
    args = parser.parse_args()
    result = mlx_whisper.transcribe(
        args.audio,
        path_or_hf_repo=args.model,
        language='en',
        condition_on_previous_text=False,
        word_timestamps=False,
        verbose=False,
    )
    raw = result.get('text', '').strip()
    expected = canonical(args.expected)
    heard = canonical(raw)
    raw_words = re.findall(r"[a-z']+", raw.lower())
    leading = raw_words[0] if raw_words else ''
    trailing = raw_words[-1] if raw_words else ''
    expected_terms = [term for term in CRITICAL if term in expected]
    missing = [term for term in expected_terms if term not in heard]
    print(json.dumps({
        'text': raw,
        'canonical_expected': expected,
        'canonical_heard': heard,
        'wer': round(wer(expected, heard), 4),
        'critical_missing': missing,
        'leading_filler': leading in {'uh', 'um', 'er', 'ah'},
        'trailing_filler': trailing in {'uh', 'um', 'er', 'ah'},
        'leading_token': leading,
        'trailing_token': trailing,
    }))


if __name__ == '__main__':
    main()
