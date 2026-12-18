# Motion and product-launch research

This repo is the home for the video pipeline and the research that informs it. The main product repo stays lean; it does not carry Remotion, fonts, voice weights, music code or rendering experiments.

## What we used

| Source | What it contributed |
| :--- | :--- |
| [Remotion](https://github.com/remotion-dev/remotion) | The production engine: React scenes, frame-stepped output, stills and MP4 render. |
| [Remotion Skills](https://github.com/remotion-dev/skills) | Remotion-native motion patterns and scene recipes; the most directly useful item in the list. |
| [Impeccable](https://github.com/pbakaus/impeccable) | The final-frame polish checklist: spacing, contrast, alignment, typography and transition rhythm. |
| [Lemo-Opuscar](https://github.com/lemomo-ai/Lemo) | Reference for cinematic colour looks and title-card pacing. |
| [mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | Reference for repeatable motion-graphics styles; useful for future scene templates. |
| [Caramel-2](https://github.com/naklecha/caramel-2) | Local female narration: sentence-level generation, phonetic fixes and ASR-checked retries. |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Reference for writing HTML that becomes video; not used because the project is already Remotion-native. |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Reference for timeline-style motion; good future option for long-form explainers. |
| [Manim](https://github.com/ManimCommunity/manim) | Future option for math-first explainers; not needed for this product film. |
| [Three.js](https://github.com/mrdoob/three.js) | Future option for real 3D in the browser; this cut uses original SVG/CSS glass forms instead. |
| [Blender MCP](https://github.com/ahujasid/blender-mcp) | Future option for a true 3D hero object; Blender is not installed on this machine and no 3D was required for this cut. |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | Future option for upscaling screen recordings or low-resolution footage; not useful for flat vector graphics. |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | Storyboard and scene-sketch tool; useful before the next cut. |
| [anything2explainer](https://github.com/Vincentwei1021/anything2explainer) and [huashu-motion](https://github.com/alchaincyf/huashu-motion) | Format references for voiced explainers and launch films; not dependencies. |
| [OneTake](https://github.com/feitangyuan/onetake) | Reference for one-smooth-shot pacing; the current film uses scene cross-fades rather than a single continuous camera move. |

## What we rejected for this cut

- **Blender / headless Blender** — not installed, and a full 3D pipeline would add render time and file size for a 44.5-second flat-graphics film. The soft glass orb and aurora backdrop are original SVG/CSS, so the source stays portable and the encode stays small.
- **Manim** — excellent for mathematical animation, unnecessary for a product launch.
- **Motion Canvas** — a strong alternative engine, but switching would mean rebuilding the scene graph and losing the Remotion still/MP4 pipeline already in place.
- **Lemo-Opuscar and mg-styles-15** — useful look references, not runtime dependencies. Their ideas were folded into the palette and transition language rather than imported as assets.
- **HyperFrames** — HTML-to-video is an interesting alternative, but Remotion already gives frame-accurate React output and a clean still workflow.

## Colour direction

The launch-film palette is Pastel Editorial: Orchid Paper `#F8F2F7`, Aubergine Ink `#2B2145`, and balanced pastel blocks from Iris `#E3E7FF`, Sky `#DAF2FC`, Jade `#D9F5E8`, Butter `#FFEFC9`, Coral `#FFDDD2`, Rose `#FFDDEC`, Lilac `#EBE0FF` and Berry `#F4DFF9`. Deep inks carry text and numerals; pastel fills carry surfaces. Terminal cards are light (`#FCF9FF` → `#F2ECF7`) rather than dark.

The visual goal is a product launch, not a dashboard: large Poppins 850 statements, generous space, light terminal cards, a single editorial chart and one unambiguous GitHub star CTA at the outro.

## v2 pacing audit

The v1 cut was 60 s and 9 scenes. v2 cuts the redundant stats slide and the mid-video star ask, removes the `105 stars` callout from traction, uses the unpinned install command everywhere, and ends at 44.5 s with 7 scenes. The chart now uses a true calendar-linear x-axis, `pathLength` line drawing, a separate area clip and independent spring-scaled dots. Captions are phrase-level and confined above the bottom 135 px safe zone. Terminal cards are light, the `mcp.json` card fills the right column, and the scrolling marquee is gone. Security is strictly four cards.

## X post: MCP token efficiency

[Jacob Kieser's post](https://x.com/jacobkieser/status/2133619483843432788) describes rebuilding an MCP server after studying how Supabase and Datadog structure theirs, cutting token usage by up to 85%, and turning the result into a reusable prompt. It is useful **product** research: MCP tool count, tool descriptions, input schemas and discoverability affect agent token cost and tool choice. It is not a video-generation technique and it is not a claim about this server. We should only use it as positioning or a future benchmark after measuring this repo's own `tools/list` and token usage.

## Data method

Downloads are from the project's metrics history, captured 2026-12-17:

- npm all-time: **23,726**
- PyPI all-time: **8,990**
- Docker Hub pulls: **33,404**
- Total: **66,120**
- GitHub stars: **105**

The chart uses cumulative snapshots from 2026-05-04 to 2026-12-17. npm and Docker are cumulative all-time values; PyPI is the mirror-inclusive daily series from 2026-07-01, summed through 2026-12-16, matching the snapshot value of 8,990. The final 2026-12-17 snapshot adds the all-channel total of 66,120. The raw chart points are in `src/metrics.ts`.

## Speed baseline

The speed scene compares the v1 baseline of **47 ms** (Node.js / v5) with the current **~17 ms** (Bun / v6.1), which is about **2.8×** faster. The same verified product facts are **0 runtime dependencies**, a **56 KB** entry point, **~17 ms** startup, and **159 tests**. The scene labels both sides explicitly because the earlier pale bar was not readable after H.264 compression.

## Male 60-second cut

The 44.5 s v2 edit pushed Caramel-2 to 1.64× and sounded rushed. The 60 s Caramel female cut slowed it down, but the accent, modulation and sentence pauses were still wrong. The final cut switches to Microsoft Edge TTS **`en-US-GuyNeural`** — a deeper US male — at **+8% rate / −4 Hz pitch**, and rewrites the script into **122 words / 32 short sentences / 32 captions**.

Real pauses now carry the pace: **0.35 s between sentences**, **0.45 s between scenes**, 0.20 s lead and 0.30 s tail. Raw narration is 65.39 s; `atempo=1.1274` brings it to **58.0 s voice**, and a 2.0 s music tail makes a **60.0 s film**. All 32 clips pass ASR QA at **WER 0.000**. The final mix measures **−14.15 LUFS / −2.80 dBTP / 1.70 LU**, with the music bed at 0.50 and sidechain-ducked under the voice.

See `docs/PUBLIC_SPEAKING.md` for the delivery principles: tension first, one idea per sentence, rule of three, pause before the number, downward inflection, one thing on screen, one ask.
