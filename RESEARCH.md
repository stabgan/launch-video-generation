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
| [Caramel-2](https://github.com/naklecha/caramel-2) | Local female narration: natural pacing, short-line generation, four-take selection. |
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

- **Blender / headless Blender** — not installed, and a full 3D pipeline would add render time and file size for a 60-second flat-graphics film. The soft glass orb and aurora backdrop are original SVG/CSS, so the source stays portable and the encode stays small.
- **Manim** — excellent for mathematical animation, unnecessary for a product launch.
- **Motion Canvas** — a strong alternative engine, but switching would mean rebuilding the scene graph and losing the Remotion still/MP4 pipeline already in place.
- **Lemo-Opuscar and mg-styles-15** — useful look references, not runtime dependencies. Their ideas were folded into the palette and transition language rather than imported as assets.
- **HyperFrames** — HTML-to-video is an interesting alternative, but Remotion already gives frame-accurate React output and a clean still workflow.

## Colour direction

The launch-film palette is deliberately lower-chroma than the first pass. The background is warm porcelain `#F7F2EA`, with deep ink `#1C1B19`. Supporting shades are muted terracotta `#B36B58`, blush `#E3B8AB`, sage `#637E66`, powder blue `#5F7B95`, soft lilac `#76698B` and butter `#95803F`. The pastel fills are `#F2E1DA`, `#E5EEE4`, `#E5EEF5`, `#EAE5F0` and `#F3EEDD`.

The visual goal is a product launch, not a dashboard: large Poppins 850 statements, generous space, glass panels, slow glass-orb motion, a single editorial chart and two unambiguous GitHub star calls-to-action.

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
