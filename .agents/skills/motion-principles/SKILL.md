---
name: motion-principles
description: >-
  Applies the 14 principles of natural animation (squash & stretch, anticipation,
  easing, overshoot, arcs, secondary action, continuity) to eliminate rigid or
  robotic motion in Remotion compositions.
---

# Motion Principles & Natural Animation

Ensure every movement conveys physical weight, momentum, intent, and polish.

## The 14 Core Principles in Remotion

1. **Squash and Stretch**: Subtle volume-preserving scale distortion (`scaleX * scaleY ≈ 1`) on impacts or snappy launches.
2. **Anticipation**: Small reverse offset (`anticipationOffset` in `src/animations/motion-utils.ts`) for 4–8 frames before a major launch.
3. **Staging**: Isolate focal elements with contrast, negative space, or subtle backdrop dimming.
4. **Ease In & Ease Out**: Use `EASE_OUT_EXPO`, `EASE_IN_OUT_QUART`, or `EASE_CINEMATIC` from `src/animations/easing.ts`.
5. **Follow Through**: Secondary elements (badges, underlines, shadows) keep moving briefly after the primary element stops.
6. **Overlapping Action**: Offset child animations with `getStaggerDelay` so joints/parts never start and stop simultaneously.
7. **Secondary Action**: Add supporting micro-motion (rotating reticle, pulsing glow, drifting grid) during hold windows.
8. **Timing**: Heavy objects move slower (`SPRING_HEAVY`); light UI tags snap fast (`SPRING_SNAPPY`).
9. **Spacing**: Non-linear frame-to-frame increments create crisp acceleration and soft landings.
10. **Exaggeration**: Amplify key beats (brief overshoot scale `1.06`) for emphasis without breaking readability.
11. **Arcs**: Move traveling objects along quadratic curves (`arcPosition`) instead of rigid straight diagonals.
12. **Appeal**: Clean proportions, balanced negative space, crisp optical alignment.
13. **Overshoot & Settle**: Use `SPRING_OVERSHOOT` or `EASE_OUT_BACK` for hero entrances so elements settle naturally.
14. **Motion Continuity**: Carry velocity and direction across scene transitions.

## Anti-Patterns to Reject

- Purely linear `interpolate(frame, [0, 30], [0, 100])` on UI or typography.
- Identical start/end frame on all sibling elements.
- Dead static frames with zero ambient or secondary life.
- Excessive bounce on serious corporate or cinematic typography.

## Verification Checklist

- [ ] Every primary entrance uses a named easing curve or spring preset.
- [ ] Sibling elements are staggered rather than simultaneous.
- [ ] Motion hierarchy clearly separates primary arrival from secondary details.
