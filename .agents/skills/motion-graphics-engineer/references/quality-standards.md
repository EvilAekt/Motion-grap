# Motion Design Quality Standards

## 1. Dynamic Motion Over Slideshow Motion
- Elements must enter and exit with physical intent (weight, momentum, deceleration, settle).
- Stagger sibling elements (3–6 frames apart at 30fps) so the frame feels choreographed rather than popping simultaneously.

## 2. Visual Hierarchy
Control viewer attention at every frame using:
1. **Scale & Contrast**: Hero message dominates; supporting metadata steps back in weight and opacity.
2. **Temporal Offset**: Primary element lands first; secondary badge/caption follows 6–12 frames later.
3. **Depth**: Foreground crisp, background softer or moving at lower parallax factor.

## 3. Timing & Pacing Variation
- Alternate fast kinetic transitions (10–18 frames) with readable hold windows (35–60 frames) so viewers absorb copy.
- Use anticipation (subtle pullback before launch) and overshoot/settle (`SPRING_OVERSHOOT`) for hero arrivals.

## 4. Visual Continuity
- Carry a visual anchor across cuts: a horizontal accent bar extending into the next scene's divider, a morphing geometric shape, or matching camera pan direction across a wipe.

## 5. Professional Finishing
- Consistent margins/safe areas (at least 8–10% padding on 16:9; extra top/bottom safe zones on 9:16 social).
- Tabular numerals (`fontVariantNumeric: 'tabular-nums'`) for all animated counters so digits do not jitter horizontally.
- Subtle texture (micro-grid, radial light falloff, low-opacity film grain) to prevent flat digital look.

## 6. Anti-Generic-AI Checklist
Reject any draft that relies exclusively on:
- Uniform linear `interpolate` without `Easing` or `spring`.
- Every card doing the exact same `opacity: 0->1, translateY: 20->0` simultaneously.
- Zero secondary motion during hold windows (frames should stay alive via subtle drift, ambient particles, or light shifts).
