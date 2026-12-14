---
name: infographic-data-motion
description: >-
  Builds data-driven animated charts, KPI counters, progress rings, and timelines
  with strict numerical accuracy, tabular numerals, and clean data-to-UI separation.
---

# Infographic & Data Visualization Motion

Communicate quantitative insights clearly with motion that reveals trends without distorting data.

## Core Rules

1. **Strict Data Integrity**: Never fabricate, round destructively, or alter values to look prettier. Always drive charts and counters from typed data modules (`src/data/*.ts`).
2. **Tabular Numerals**: Always apply `fontVariantNumeric: 'tabular-nums'` to `AnimatedCounter` so digits stay horizontally locked during count-up.
3. **Proportional Scaling**: Bar heights, progress ring strokes, and chart axes must map linearly and accurately to real values against a clearly labeled baseline/max.

## Workspace Components

- `AnimatedCounter` (`src/components/charts/AnimatedCounter.tsx`): Eased count-up with prefix/suffix and decimal precision.
- `AnimatedBarChart` (`src/components/charts/AnimatedBarChart.tsx`): Staggered spring bars with exact value callouts and baseline rules.
- `ProgressRing` (`src/components/charts/ProgressRing.tsx`): SVG circular gauge using `strokeDashoffset` animation.

## Verification Checklist

- [ ] Data arrays live in `src/data/` or `defaultProps`, separate from visual components.
- [ ] Final settled frame displays 100% exact target values and labels.
- [ ] Axis labels and units are legible at target delivery resolution.
