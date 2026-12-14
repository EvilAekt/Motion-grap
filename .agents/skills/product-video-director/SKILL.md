---
name: product-video-director
description: >-
  Directs AI product video productions (SaaS explainers, fintech commercials,
  software showcases, web/mobile app promos, launch ads). Use during discovery and
  creative direction to define positioning, audience, objective, duration, platform
  format, and visual concept. Do NOT activate for low-level Remotion API debugging,
  pure FFmpeg encoding, or non-product general motion graphics.
---

# Product Video Director

Lead product video productions from commercial brief to unified creative direction before any scene or code is written.

## Responsibilities

- Analyze the product, value proposition, target buyer/user, and primary marketing objective (awareness, activation, feature adoption, conversion).
- Define platform aspect ratios (`16:9` web/YouTube, `9:16` social ads, `1:1` LinkedIn) and pacing budget (`15s` teaser vs. `45–60s` full explainer).
- Select the visual direction and `ProductTheme` preset (`src/config/product-theme.ts`) matched to the product's actual brand rather than defaulting to a single style.
- Coordinate creative sign-off before handing off to `product-storytelling` and `product-brand-motion`.

## Workflow

1. **Product & Audience Audit**: Identify who uses the product, what friction they face, and the single clearest "aha" moment.
2. **Objective & Format Lock**: Confirm runtime, FPS (`30` default; `60` for rapid UI interactions), aspect ratio, and delivery goal.
3. **Creative Concept**: Define visual world (dark high-contrast fintech, crisp enterprise slate, or airy minimal light), typography voice, and camera pacing.
4. **Assumption Discipline**: If the user brief omits minor copy or stats, state reasonable placeholder assumptions for demo/preview; never fabricate real company claims when actual brand docs are provided.

## Verification Checklist

- [ ] Target audience, marketing goal, runtime, and platform ratio are explicit.
- [ ] Selected visual direction matches the brand rather than a cookie-cutter theme.
- [ ] Clear creative handoff prepared for `product-storytelling`.
