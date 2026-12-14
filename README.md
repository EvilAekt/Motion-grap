# Motion Graphics Production Workspace

A complete, modular Motion Graphics production environment powered by **Remotion v4**, **TypeScript**, **FFmpeg 9.1**, and an **Antigravity 13-Skill System**.

## Quickstart (Windows PowerShell)

> Note: Use `npm.cmd` and `npx.cmd` in PowerShell if script execution policy restricts `.ps1` shims.

```powershell
# 1. Generate synthetic demo audio stem
npm.cmd run audio:gen

# 2. Typecheck TypeScript sources
npm.cmd run typecheck

# 3. Launch Remotion Studio for live preview
npm.cmd run studio

# 4. Render any demo composition
npm.cmd run render:demo5

# 5. Run automated FFprobe + frame extraction QA
npm.cmd run qa:video -- out/demo05-advanced-showcase.mp4
```

## Included Demo Compositions

1. `Demo01-KineticTypography` (+ `Demo01-Vertical9x16`) — Character/word staggers, mask reveals, overshoot, dynamic rules.
2. `Demo02-CorporateMotion` — SVG stroke logo draw, structured pillars, slide transition.
3. `Demo03-CinematicMotion` — Layered 2.5D parallax planes, `CameraRig` drift, letterbox framing.
4. `Demo04-InfographicMotion` — Data-separated KPI counters, bar chart, and circular progress gauges.
5. `Demo05-AdvancedShowcase` — Spring physics, SVG shape morphing, motion trails, particles, and synchronized audio.

## Documentation

- [Environment Guide](./docs/ENVIRONMENT_GUIDE.md)
- [Production Workflow](./docs/WORKFLOW.md)
- [Animation Guide](./docs/ANIMATION_GUIDE.md)
- [Rendering Guide](./docs/RENDERING_GUIDE.md)
- [Skill Usage Guide](./docs/SKILL_USAGE_GUIDE.md)
