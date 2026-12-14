---
name: product-video-orchestrator
description: >-
  Master coordinator for Professional AI Product Video Production (SaaS explainers,
  fintech commercials, software showcases, web/mobile app demos, product launches).
  Routes briefs across Product Video skills, Haider's remotion-motion-graphics craft,
  and official Remotion v4 skills using progressive disclosure and conflict resolution.
  Do NOT activate for non-product abstract visuals or standalone Remotion CLI tasks.
---

# Product Video Studio Orchestrator

Coordinate end-to-end product video production from brief discovery to verified export without duplicating technical reference material.

## 9-Phase Product Video Production Workflow

- **PHASE A — DISCOVERY**: Activate `product-video-director` + `product-storytelling` (+ `product-reference-analysis` if user provides a reference video).
- **PHASE B — CREATIVE DIRECTION**: Lock `ProductTheme` tokens via `product-brand-motion` (colors, fonts, shadows, glow, pacing).
- **PHASE C — STORYBOARD**: Define scene-by-scene narrative, frame math, and transition motivation (`storyboard-scene-planning`).
- **PHASE D — ASSET PREPARATION**: Inventory screenshots, logos, fonts, and audio in `public/` (verify UI accuracy).
- **PHASE E — REMOTION IMPLEMENTATION**: Load `remotion-best-practices` + `remotion-markup` + `remotion-motion-graphics` + `product-ui-motion` + `product-2.5d-compositing`.
- **PHASE F — PREVIEW**: Use `remotion-studio` or `npx.cmd remotion still` to inspect key scenes before full export.
- **PHASE G — ITERATION**: Fix spacing, readability, cursor timing, and transitions based on visual still inspection.
- **PHASE H — QUALITY ASSURANCE**: Run `product-video-qa` (`typecheck`, `qa:video`, `read_file` frame review).
- **PHASE I — FINAL EXPORT**: Use `remotion-render` + FFmpeg post-processing ONLY when the user is ready for or requests final video export.

## Progressive-Disclosure Skill Routing Table

Load only the skills needed for the current phase:
1. Brief & Positioning -> `product-video-director`
2. Narrative & Conversion Arc -> `product-storytelling`
3. Reference Video Supplied -> `product-reference-analysis`
4. Software / Dashboard / App UI -> `product-ui-motion`
5. Floating Windows / Depth / 3D Tilt -> `product-2.5d-compositing`
6. Brand Identity / Theme / Logo Reveal -> `product-brand-motion`
7. Motion Craft & Anti-Generic-AI Rules -> `remotion-motion-graphics`
8. Remotion API Architecture -> `remotion-best-practices`
9. React Markup & Media Tags -> `remotion-markup`, `remotion-multimedia`, `remotion-elements`, `remotion-captions`
10. API Uncertainty Check -> `remotion-docs`, `remotion-interactivity`
11. Live Preview -> `remotion-studio`
12. Final Export & QA -> `remotion-render`, `product-video-qa`

> **Important Scope Note**: `remotion-saas` covers building SaaS *applications powered by Remotion*, NOT SaaS marketing videos. Do not route SaaS explainer commercials to `remotion-saas`.

## Conflict Resolution Rules (5-Tier Priority)

When instructions across skill sources differ:
1. **Official Remotion Docs (`remotion-*`)** govern Remotion v4 API correctness and compatibility (e.g., `@remotion/media` vs `<OffthreadVideo>` depending on installed package APIs).
2. **Haider (`remotion-motion-graphics`)** governs motion craft, spring physics, stagger, texture, and anti-generic-AI discipline.
3. **Product Video Skills (`product-*`)** govern storytelling, UI legibility, and commercial art direction.
4. **User Brand Requirements** override default palettes, typography, and stylistic presets.
5. **Readability & Purpose Guardrail**: Never apply blanket rules rigidly when they hurt product clarity:
   - Do NOT force Ken Burns zoom/pan onto sharp UI screenshots that must remain crisp.
   - Do NOT force linear easing bans when a subtle constant-speed camera drift or scan beam reads cleaner.
   - Do NOT force a 5-layer stack or a single dark-purple hero color if the brand/scene requires clean minimalism.
