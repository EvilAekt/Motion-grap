---
name: cinematic-camera-25d
description: >-
  Builds layered 2.5D compositions with virtual camera zoom, pan, tilt, organic
  handheld drift, parallax depth planes, letterbox framing, and atmospheric depth
  using CameraRig and ParallaxLayer.
---

# Cinematic Camera & 2.5D Motion

Use virtual camera choreography to create spatial depth and emotional pacing.

## Core Components

- `CameraRig` (`src/components/camera/CameraRig.tsx`): Smooth animated `zoom`, `panX`, `panY`, `rotateDeg`, plus deterministic organic drift via `@remotion/noise` (`noise2D`).
- `ParallaxLayer`: Multiplies camera offset by `depth` (`0.1` far background -> `1.0` focal plane -> `1.5` foreground accents).

## Cinematography Guidelines

1. **Story-Driven Camera Moves**:
   - **Slow Push-In (`1.0 -> 1.08`)**: Builds tension, focus, or intimacy.
   - **Pull-Back Reveal (`1.25 -> 1.0`)**: Unveils context or scale.
   - **Lateral Track**: Connects sequential spatial beats cleanly.
2. **Depth Separation**: Always compose at least 3 depth planes (far backdrop, mid focal subject, subtle foreground bokeh/particles or framing elements).
3. **Edge Margin**: When zooming out or panning, oversize background layers (`scale >= 1.15`) so canvas edges never expose empty background.

## Verification Checklist

- [ ] Camera pan/zoom never exposes bare canvas edges.
- [ ] At least 3 distinct parallax depth layers are present in 2.5D scenes.
- [ ] Camera curves use smooth easing (`EASE_CINEMATIC`) without abrupt stops.
