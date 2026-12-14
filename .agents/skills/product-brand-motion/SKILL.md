---
name: product-brand-motion
description: >-
  Defines product brand identity in motion including logo reveals, brand intros/outros,
  centralized ProductTheme color/typography/glow presets, and signature transitions.
  Use when establishing or applying brand visual systems. Do NOT activate for low-level
  Remotion CLI rendering or audio-only stems.
---

# Product Brand Motion

Build unmistakable, consistent brand motion systems driven by centralized configuration rather than hardcoded styles.

## Centralized Design System

Always drive brand visuals from `ProductTheme` (`src/config/product-theme.ts`):
- `FINTECH_VIOLET_THEME` — Dark purple (`#090612`), violet glow (`#7C3AED`), crisp white UI cards (`#FFFFFF`).
- `ENTERPRISE_SLATE_THEME` — Deep navy slate (`#08101D`), sky/indigo accents (`#38BDF8`).
- `MINIMAL_LIGHT_THEME` — Clean off-white canvas (`#F8FAFC`), ink typography, cobalt accent.

## Brand Rules

1. **Brand Priority**: When user brand colors, fonts, or logos are provided, create or customize a `ProductTheme` token object immediately. Treat dark purple + violet glow as one selectable preset—never force it onto unrelated brands.
2. **Signature Logo Reveal**: Combine SVG stroke evolution (`evolvePath`), geometric assembly, or light-sweep masks with a crisp wordmark reveal (`KineticText`).
3. **Consistency Across Beats**: Keep border radii, shadow softness, font pairings, and accent glow intensity unified from Scene 01 to the closing CTA.

## Verification Checklist

- [ ] Colors, fonts, shadows, and glow pull from `ProductTheme` (zero arbitrary inline hex defaults).
- [ ] Brand logo reveal and closing lockup match seamlessly.
- [ ] Contrast between UI surface text and background passes visual inspection.
