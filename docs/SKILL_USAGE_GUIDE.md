# Antigravity AI Product Video & Motion Graphics Skill Guide

Workspace rules live in `AGENTS.md`, and modular skills live under `.agents/skills/` following Antigravity's official progressive-disclosure specification (`SKILL.md` with YAML frontmatter).

## 1. AI Product Video Studio Layer (`product-*`)

- **Master Coordinator**: `product-video-orchestrator` — Routes product briefs across the 9-phase workflow (`PHASE A — DISCOVERY` through `PHASE I — FINAL EXPORT`) and enforces the 5-tier Conflict Resolution Rules.
- **7 Product Specialization Skills**:
  - `product-video-director` — Product positioning, audience, objective, duration, format, creative concept.
  - `product-storytelling` — Hook -> Problem -> Solution -> Reveal -> Feature -> Workflow -> Benefits -> CTA.
  - `product-ui-motion` — Screenshot & React UI animation + `references/microinteractions.md`.
  - `product-2.5d-compositing` — `BrowserFrame`, `PerspectivePanel`, `FloatingCard`, depth parallax, motivated UI transitions.
  - `product-brand-motion` — Brand intro/outro, logo reveal, centralized `ProductTheme` (`src/config/product-theme.ts`).
  - `product-reference-analysis` — 14-point reference reverse-engineering + 8-phase Reference-Based Production Mode.
  - `product-video-qa` — Storytelling, UI accuracy, readability, audio sync, FFprobe & frame inspection.

## 2. Official Remotion v4 Technical Foundation (`remotion-*`, version `4.0.549`)

Installed from `remotion-dev/skills`:
- Required Core 10: `remotion-best-practices`, `remotion-create`, `remotion-markup`, `remotion-studio`, `remotion-render`, `remotion-elements`, `remotion-captions`, `remotion-docs`, `remotion-multimedia`, `remotion-interactivity`.
- Additional Official Skills: `remotion-maps`, `remotion-license`, `remotion-upgrade`, `remotion-saas` *(use `remotion-saas` only for Remotion-powered SaaS application architecture, never for SaaS promo videos)*.

## 3. Motion Craft Foundation (`remotion-motion-graphics`)

Installed from `haidrrrry/claude-remotion-skill` with full `references/design-rules.md`, `references/motion-patterns.md`, and `assets/theme.ts`. Governs springs, easing, staggers, texture, audio sync, and anti-generic-AI craft.

## 4. General Motion Graphics Engine (`motion-graphics-engineer` + 12 Sub-Skills)

- `motion-graphics-engineer` (orchestrator), `creative-problem-solving`, `motion-art-direction`, `storyboard-scene-planning`, `motion-principles`, `advanced-animation-timeline`, `kinetic-typography`, `cinematic-camera-25d`, `visual-effects-motion`, `infographic-data-motion`, `audio-sound-design`, `rendering-performance-optimization`, `motion-graphics-qa`.
