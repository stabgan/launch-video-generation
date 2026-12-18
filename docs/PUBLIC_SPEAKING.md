# Public-speaking and launch-film principles

A launch video is a short speech with pictures. The pictures support the argument; the voice carries it. These are the rules used for the 60-second male-voice cut.

## 1. Lead with tension, not a slogan

Open with the problem the audience already feels. Name the cost in plain words. Then give the turn.

> Your agent needs chat, vision, audio, video. Five servers. Five API keys. Now, one.

The hook is four short sentences, not one long sentence. Each period is a pause, and the last two words land alone.

## 2. One idea per sentence

A listener cannot parse a 28-word sentence while watching a chart. Write for the ear: one claim, one breath, one beat. If a sentence needs a comma to survive, it is probably two sentences.

## 3. Use the rule of three

Three short beats are easy to remember and easy to say:

- Chat. Vision. Audio. Video.
- Nineteen tools. Seven hundred plus models. One config.
- Built on Bun. Zero runtime dependencies. Fifty-six kilobyte entry point.

Three beats create rhythm; a fourth becomes a list.

## 4. Pause before the number

The number is the proof. Do not rush into it. Pause, say the number, then pause again before the consequence.

- “Sixty-six thousand one hundred twenty downloads.” — pause — “Across Docker, npm, and PyPI.”
- “Seventeen milliseconds.” — pause — “But the old baseline was forty-seven.”

In the v3 cut this is implemented as **0.35 s between sentences** and **0.45 s between scenes**, before any tempo adjustment. The 60-second runtime comes from breathing room, not from speaking faster.

## 5. Use downward inflection

Confident delivery falls at the end of a statement. Avoid upspeak. Short declarative sentences make that easier: “Now, one.” not “And now it kind of becomes one?” The male voice is `en-US-GuyNeural` at +8% and −4 Hz: still conversational, with more weight and no accent drift.

## 6. Show one thing at a time

Every caption is one phrase. Every scene has one job: problem, promise, proof, speed, trust, traction, CTA. The viewer should never have to choose between reading the caption, the chart and the terminal at the same moment.

## 7. End with one ask

A launch video that asks for five things gets zero. The outro has one install command and one action: star the repo. The star count is not read; the ask is.

## The seven-beat launch structure

1. **Tension** — what costs the audience today?
2. **Promise** — what changes if the tension disappears?
3. **Proof** — show the product doing the work, not a feature list.
4. **Speed** — an explicit before/after, not a vague claim.
5. **Trust** — four concrete guarantees, not a security buzzword.
6. **Traction** — one honest number with its channel split.
7. **Ask** — one command, one CTA.

## Script checklist

- 100–130 words for 60 seconds, depending on the voice.
- 3–5 sentences per scene; no sentence over 16 words.
- The hook has a contrast: old way → new way.
- Key numbers are spoken slowly and shown as text.
- Every spoken modality appears on screen.
- No claim without a source in `RESEARCH.md`.
- Read it aloud once; if you run out of breath, split it.
- Run the ASR gate; a line that Whisper cannot transcribe is not clear enough for a listener.
