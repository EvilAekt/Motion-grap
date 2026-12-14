# Standard 9-Phase Motion Graphics Production Workflow

1. **PHASE 1 — BRIEF ANALYSIS**: Define objective, audience, duration, platform/aspect ratio, message, and tone.
2. **PHASE 2 — CREATIVE DIRECTION**: Lock genre identity, color palette, typography hierarchy, and motion language.
3. **PHASE 3 — STORYBOARD**: Break down scenes, exact frame counts (`TransitionSeries` overlap math), framing, and continuity bridges.
4. **PHASE 4 — ASSET PREPARATION**: Place images, videos, SVGs, fonts, and audio in `public/` and reference them with `staticFile()`.
5. **PHASE 5 — ANIMATION DEVELOPMENT**: Build modular scenes and compositions using `src/animations/` and `src/components/`.
6. **PHASE 6 — PREVIEW & ITERATION**: Run `npm.cmd run typecheck`, preview in Remotion Studio (`npm.cmd run studio`), and inspect stills via `npx.cmd remotion still`.
7. **PHASE 7 — QUALITY CONTROL**: Run `npm.cmd run qa:video -- <video.mp4>` to verify streams, check for black frames, and inspect extracted frames.
8. **PHASE 8 — FINAL RENDER**: Render target master or platform delivery presets with `npm.cmd run render:preset`.
9. **PHASE 9 — DELIVERY**: Deliver video, source files, config, asset list, FFprobe summary, and revision notes.
