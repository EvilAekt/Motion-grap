# Standard 9-Phase Motion Graphics Production Workflow

## Phase 1 — Brief Analysis
- **Goal**: Define what success looks like.
- **Extract**: Purpose, target audience, platform (YouTube 16:9, Reels/TikTok 9:16, LinkedIn 1:1), total duration, key message, CTA, tone, mandatory brand assets.
- **Decision Rule**: Ask only if critical brand assets (logo, copy, VO, exact numbers) are absent and cannot be reasonably assumed. Otherwise document creative assumptions clearly.

## Phase 2 — Creative Direction
- **Deliverables**:
  - Visual style tag (e.g., Editorial Minimal, Modern Corporate, Cinematic 2.5D, Futuristic Tech, Data Infographic).
  - Palette (Primary BG, Surface, Primary Text, Secondary Text, Accent 1, Accent 2) with WCAG-readable contrast.
  - Typography pairing (Display + Body + Monospace for metrics) with clear size scale.
  - Motion language (e.g., crisp exponential snaps vs. heavy cinematic drifts vs. bouncy tactile springs).

## Phase 3 — Storyboard & Timeline Architecture
- Map total seconds * FPS = total frames.
- Account for `@remotion/transitions` overlap: `total = sum(sceneDurations) - sum(transitionDurations)`.
- For every scene record: Frame Range, Visual Goal, Focal Hierarchy, Camera Motion, Entry/Exit Continuity Bridge, Audio Cue.

## Phase 4 — Asset Preparation
- Place local media in `public/images/`, `public/videos/`, `public/audio/`, `public/fonts/`.
- Reference local assets exclusively via Remotion's `staticFile()`.
- Verify fonts load deterministically via `@remotion/google-fonts` or local `@font-face` before render.

## Phase 5 — Animation Development
- Keep data (`src/data/`), timing math (`src/animations/`), reusable UI (`src/components/`), scenes (`src/scenes/`), and compositions (`src/compositions/`) cleanly separated.
- Add `zod` schemas for parameterized compositions (`defaultProps`).

## Phase 6 — Preview & Iteration
- Run `npm.cmd run typecheck`.
- Render key transition and peak-action stills (`npx.cmd remotion still`) and inspect with `read_file`.
- Fix spacing, overlap, contrast, or easing issues immediately before full encoding.

## Phase 7 — Quality Control
- Run `npm.cmd run qa:video -- <output.mp4>`.
- Verify: exact width/height/FPS, expected duration, valid video/audio codecs, zero unexpected black frames (`blackdetect`), readable typography on extracted PNGs.

## Phase 8 — Final Render
- Use `npm.cmd run render:preset` for H.264, H.265/HEVC, WebM, MOV, or audio-only exports.
- Match CRF/bitrate to delivery target (production master vs. web delivery).

## Phase 9 — Delivery
- Provide: rendered file path, composition ID & props used, FFprobe summary, source file links, and any asset/revision notes.
