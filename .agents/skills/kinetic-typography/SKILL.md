---
name: kinetic-typography
description: >-
  Designs and implements expressive kinetic typography including character/word/line
  staggers, mask reveals, tracking expansion, split-text transitions, and audio-synced
  headlines using KineticText and custom typographic layouts.
---

# Kinetic Typography

Create legible, dynamic typography where motion reinforces meaning and rhythm.

## Capabilities

- Character-by-character, word-by-word, and line-by-line staggered entrances (`src/components/typography/KineticText.tsx`).
- Overflow-hidden mask reveals (sliding out of an invisible baseline).
- Tracking (letter-spacing) contraction/expansion and scale overshoot.
- Dynamic typographic rule lines, highlighted pill markers, and split-screen layouts.
- Subtitle and voice-over beat synchronization.

## Typography Design Rules

1. **Readability First**: Maintain high contrast and keep motion settle fast (12–22 frames) so words become readable immediately.
2. **Vary Techniques**: Combine baseline mask reveals for body lines, staggered character overshoot for punchy hero words, and kinetic rule expansion for metadata.
3. **Font Loading**: Use `@remotion/google-fonts` (`Inter`, `Space Grotesk`, `JetBrains Mono`) and avoid system fallback jitter.

## Anti-Patterns

- Repeating identical fade-in + slide-up across every text block.
- Overlapping characters or clipped descenders (`g`, `y`, `p`) caused by tight `overflow: hidden` without vertical padding.

## Verification Checklist

- [ ] Descenders and ascenders are never accidentally clipped by mask containers.
- [ ] Text holds long enough to be comfortably read at target FPS.
- [ ] Visual hierarchy distinguishes kicker, headline, and supporting caption.
