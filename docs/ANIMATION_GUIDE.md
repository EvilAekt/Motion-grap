# Animation Principles & Engineering Guide

## The 14 Motion Principles Applied in Code

1. **Squash & Stretch**: Preserve visual volume during snappy impacts (`scaleX`/`scaleY` inverse pairs).
2. **Anticipation**: Apply `anticipationOffset()` before rapid launches.
3. **Staging**: Use contrast, negative space, and timing isolation to direct attention.
4. **Ease In & Ease Out**: Use `EASE_OUT_EXPO`, `EASE_IN_OUT_QUART`, or `EASE_CINEMATIC` from `src/animations/easing.ts`.
5. **Follow Through & Overlapping Action**: Stagger sibling elements with `getStaggerDelay(index, total, step, mode)`.
6. **Secondary Action**: Keep scenes alive with `AmbientParticles`, subtle `CameraRig` drift, or rotating accents.
7. **Timing & Spacing**: Heavy elements use `SPRING_HEAVY`; crisp UI cards use `SPRING_SNAPPY`.
8. **Exaggeration & Overshoot**: Use `SPRING_OVERSHOOT` or `EASE_OUT_BACK` for hero headlines.
9. **Arcs**: Travel along curved paths via `arcPosition(progress, start, control, end)`.
10. **Appeal & Continuity**: Align optically, preserve tabular numerals, and connect scenes with shared visual motifs.

## Strict Determinism Rule

Never drive animations with `Date.now()`, `Math.random()`, `requestAnimationFrame`, or CSS `transition` / `@keyframes`. All motion must be a pure function of `useCurrentFrame()`.
