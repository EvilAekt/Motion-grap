---
name: advanced-animation-timeline
description: >-
  Engineers deterministic frame-based timelines, spring physics, custom bezier
  easing, directional staggers, nested Sequences, and looping motion in
  TypeScript using src/animations/ utilities.
---

# Advanced Animation & Timeline Engineering

Build clean, deterministic, reusable timeline architectures in Remotion v4.

## Core Workspace Utilities

Always reuse `src/animations/`:
- `easing.ts`: `EASE_OUT_EXPO`, `EASE_IN_OUT_QUART`, `EASE_OUT_BACK`, `EASE_SNAPPY`, `EASE_CINEMATIC`, `EASE_ANTICIPATE`.
- `spring.ts`: `SPRING_SNAPPY`, `SPRING_SMOOTH`, `SPRING_BOUNCY`, `SPRING_HEAVY`, `SPRING_OVERSHOOT`, `animateSpring(...)`.
- `stagger.ts`: `getStaggerDelay(index, total, step, mode)` (`forward`, `reverse`, `center`, `edges`) and `getStaggerSpring(...)`.
- `motion-utils.ts`: `clampInterpolate`, `arcPosition`, `anticipationOffset`, `overshootScale`, `parallaxOffset`.

## Engineering Rules

1. **Always Clamp**: Use `clampInterpolate` (sets `extrapolateLeft: 'clamp'`, `extrapolateRight: 'clamp'`) unless extrapolation is explicitly intended.
2. **Local Frame Isolation**: Wrap independent scenes in `<Sequence from={...} durationInFrames={...}>` so `useCurrentFrame()` inside each scene starts at `0`.
3. **Deterministic Loops**: For seamless loops, express motion as `Math.sin((frame / loopFrames) * Math.PI * 2)` or periodic `noise2D` sampling.
4. **No CSS Transitions or `requestAnimationFrame`**: Every visual property must derive deterministically from `useCurrentFrame()`.

## Example Pattern

```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const delay = getStaggerDelay(index, items.length, 4, 'center');
const progress = animateSpring({ frame, fps, delay, config: SPRING_SNAPPY });
const translateY = clampInterpolate(progress, [0, 1], [36, 0]);
```

## Verification Checklist

- [ ] Zero CSS `transition` or `animation` keyframes used (deterministic frame rendering).
- [ ] All `interpolate()` calls properly clamped.
- [ ] TypeScript strict check passes (`npm.cmd run typecheck`).
