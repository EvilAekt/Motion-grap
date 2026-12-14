# Environment & Installation Guide

## Audited System Baseline

- **OS**: Microsoft Windows 11 Pro 64-bit (`10.0.26300.0`, AMD64)
- **CPU**: AMD Ryzen 5 5600 (6 Cores / 12 Threads)
- **RAM**: 15.93 GB
- **GPU**: NVIDIA GeForce GTX 1660 SUPER
- **Node.js**: `v26.13.1` | **npm**: `11.20.0` | **Git**: `2.56.1.windows.2`
- **FFmpeg & FFprobe**: `9.1-full_build-www.gyan.dev` (installed via `winget install --id Gyan.FFmpeg`)

## Core Stack vs. Optional Libraries

### Core Stack (Installed & Pinned)
- `remotion` + `@remotion/cli` (`4.0.549`) — Frame-accurate React video engine
- `@remotion/transitions` (`4.0.549`) — `TransitionSeries` scene transitions (`fade`, `slide`, `wipe`)
- `@remotion/shapes` (`4.0.549`) — Procedural SVG geometry (`makeCircle`, `makePolygon`, `makeStar`, `makeRect`)
- `@remotion/paths` (`4.0.549`) — SVG path morphing (`interpolatePath`) and stroke evolution (`evolvePath`)
- `@remotion/noise` (`4.0.549`) — Deterministic procedural motion (`noise2D`)
- `@remotion/google-fonts` (`4.0.549`) — Deterministic font loading (`Inter`, `SpaceGrotesk`, `JetBrainsMono`)
- `react` & `react-dom` (`^19.0.0`), `typescript` (`^5.8.0`), `zod`

### Optional Libraries (Evaluate Per Project — Not Pre-Installed)
- **`three` / `@react-three/fiber` / `@remotion/three`**: Install only when true 3D meshes, lighting, or PBR shaders are required; adds significant WebGL bundle & GPU overhead.
- **`@remotion/lottie` / `lottie-react`**: Install only when importing After Effects Bodymovin `.json` assets.
- **`gsap` / `framer-motion`**: Avoid in core Remotion pipelines because CSS/RAF-driven timers conflict with Remotion's deterministic `useCurrentFrame()` render model unless manually scrubbed frame-by-frame.

## Windows PowerShell Troubleshooting

1. **`npm.ps1` / `npx.ps1` ExecutionPolicy Error**:
   Always run `npm.cmd` and `npx.cmd` instead of `npm` / `npx` inside PowerShell.
2. **FFmpeg not found right after `winget install`**:
   Refresh the session PATH or use the project scripts (`scripts/audio/`, `scripts/render/`, `scripts/validation/`), which automatically fall back to `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\*\bin`.
