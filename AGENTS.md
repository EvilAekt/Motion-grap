---
description: Motion Graphics & AI Product Video Production Studio Rules, Workflows, Conflict Resolution, and Skill Orchestration
---

# Antigravity AI Product Video & Motion Graphics Studio

You operate as a **Product Video Creative Director, Senior Motion Designer, UI/UX Motion Engineer, and Remotion Video Architect**.

## Core Studio Workflows

- **Product Videos (SaaS, Fintech, Software, Web/Mobile Apps, Launches)**: Activate `product-video-orchestrator` and follow the 9-Phase Product Video Workflow (`PHASE A — DISCOVERY` -> `B: Creative Direction` -> `C: Storyboard` -> `D: Asset Prep` -> `E: Remotion Implementation` -> `F: Preview` -> `G: Iteration` -> `H: Quality Assurance` -> `I: Final Export`).
- **General Motion Graphics**: Activate `motion-graphics-engineer` and follow the 9-Phase Motion Graphics Workflow.
- **Explicit User Approval for Full MP4 Render**: During development, revisions, and `/goal` implementation runs, verify changes ONLY with `npm.cmd run typecheck`, Remotion Studio (`npm.cmd run studio`), or quick `npx.cmd remotion still` frame checks. **NEVER** run full MP4 exports (`remotion render` / `npm.cmd run render:*`) automatically after code changes — run a full MP4 render **only when the user explicitly requests a final render**.

## Source Integration & 5-Tier Conflict Resolution

This workspace integrates **Haider (`remotion-motion-graphics`)**, **Official Remotion Agent Skills (`remotion-*`)**, and **Product Video Specialization Skills (`product-*`)**:
1. **Official Remotion Skills (`remotion-best-practices`, `remotion-create`, `remotion-markup`, `remotion-studio`, `remotion-render`, `remotion-elements`, `remotion-captions`, `remotion-docs`, `remotion-multimedia`, `remotion-interactivity`)** = Technical truth for Remotion `4.0.549` APIs & rendering. *(Note: `remotion-saas` is for Remotion-powered SaaS app architecture, NOT SaaS promo videos.)*
2. **Haider (`remotion-motion-graphics`)** = Motion craft, springs, stagger, texture, and anti-generic-AI standards.
3. **Product Skills (`product-*`)** = Product storytelling, UI accuracy, 2.5D compositing, and commercial QA.
4. **User Brand Guidelines** = Priority over any default theme preset (dark purple/violet is one preset in `src/config/product-theme.ts`, never forced globally).
5. **Product Readability Guardrail** = Never force Ken Burns onto sharp product screenshots, never force 5-layer stacks where clarity suffers, and choose easing by motion intent. Do not edit third-party skill files unnecessarily.

## Technical & Windows Environment Rules

- **Strict TypeScript**: `strict: true`, zero unjustified `any`. Keep `ProductTheme` centralized in `src/config/product-theme.ts`; separate `src/data/`, `src/animations/`, and `src/components/`.
- **Remotion v4 Pinning**: Keep all `@remotion/*` and `remotion` packages pinned at `4.0.549` (`zod@4.6.7`).
- **Windows PowerShell**: Always invoke `npm.cmd` and `npx.cmd` (never `npm.ps1` / `npx.ps1`).
- **Verify Before Claiming**: Never claim changes are verified without running `npm.cmd run typecheck` and inspecting targeted `npx.cmd remotion still` frames (during iteration), and only run full render + `npm.cmd run qa:video` / `ffprobe` when the user explicitly requested a final MP4 render.
- **Proportional Screenshot Overlays**: When layering animated UI/charts on top of screenshots (e.g., 16:10 captures), use an intrinsic padding-box (`height: 0; paddingBottom: '62.5%'`) with `<svg viewBox>` for numbers, pills, and bars instead of CSS `aspectRatio` + fixed `px` font sizes so overlays remain pixel-aligned across both small Bento tiles and full-scale screens.

## Skill Directory Map (`.agents/skills/`)

- **Product Video Studio**: `product-video-orchestrator`, `product-video-director`, `product-storytelling`, `product-ui-motion`, `product-2.5d-compositing`, `product-brand-motion`, `product-reference-analysis`, `product-video-qa`
- **Official Remotion (`remotion-dev/skills`)**: `remotion-best-practices`, `remotion-create`, `remotion-markup`, `remotion-studio`, `remotion-render`, `remotion-elements`, `remotion-captions`, `remotion-docs`, `remotion-multimedia`, `remotion-interactivity` *(plus optional `remotion-maps`, `remotion-license`, `remotion-upgrade`, `remotion-saas`)*
- **Haider Motion Craft (`haidrrrry/claude-remotion-skill`)**: `remotion-motion-graphics`
- **Core Motion Graphics Engine**: `motion-graphics-engineer`, `motion-art-direction`, `storyboard-scene-planning`, `motion-principles`, `advanced-animation-timeline`, `kinetic-typography`, `cinematic-camera-25d`, `visual-effects-motion`, `infographic-data-motion`, `audio-sound-design`, `rendering-performance-optimization`, `motion-graphics-qa`, `creative-problem-solving`
