# Reference-Based Motion Production Mode (8 Phases)

1. **PHASE 1 — REFERENCE ANALYSIS**: Inspect the reference video end-to-end (extract key frames with `ffmpeg` if local MP4, or review provided frames) to identify visual grammar and rhythm.
2. **PHASE 2 — SHOT BREAKDOWN**: Split the reference by visual scene cuts rather than fixed intervals. Log start/end timestamps, scene goal, and focal subject.
3. **PHASE 3 — MOTION ANALYSIS**: Identify easing feel (exponential snap vs. heavy cinematic), parallax depth layers, cursor timing, and motivated transitions.
4. **PHASE 4 — VISUAL SYSTEM EXTRACTION**: Extract surface contrast rules (e.g., dark backdrop + crisp white UI cards), typography scale, and lighting/glow hierarchy—substituting the **user's** brand palette.
5. **PHASE 5 — STORYBOARD RECONSTRUCTION**: Build a fresh storyboard for the user's product adopting the reference's pacing cadence and visual clarity.
6. **PHASE 6 — REMOTION IMPLEMENTATION**: Implement each scene modularly in `src/` reusing `BrowserFrame`, `PerspectivePanel`, `FloatingCard`, `AnimatedCursor`, and `ProductTheme`.
7. **PHASE 7 — VISUAL COMPARISON**: Render verification stills at corresponding scene beats and compare rhythm, contrast, spacing, and UI legibility against the reference benchmark.
8. **PHASE 8 — FINAL POLISH**: Refine stiff curves, fix spacing/clipping issues, tighten exits, and re-verify before export.
