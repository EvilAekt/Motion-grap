---
name: visual-effects-motion
description: >-
  Implements procedural backdrops, SVG shape morphing, stroke evolution, motion
  trails, masking, glow, film grain, and ambient particle layers with high render
  performance in Remotion.
---

# Visual Effects & Motion Design

Add depth, texture, and kinetic flair while preserving legibility and fast render times.

## Capabilities & Components

- **Procedural Backdrops**: `ProceduralBackdrop` (`src/components/backgrounds/ProceduralBackdrop.tsx`) for multi-stop animated gradients, architectural grids, volumetric glows, and deterministic grain.
- **Shape Morphing & Stroke Draw**: `MorphingShape` (`src/components/shapes/MorphingShape.tsx`) powered by `@remotion/paths` (`interpolatePath`, `evolvePath`) and `@remotion/shapes` (`makeCircle`, `makePolygon`, `makeStar`, `makeRect`).
- **Motion Trails**: Render 3–5 frame-lagged clones (`frame - i * 2`) with decaying opacity (`0.35 -> 0.08`) during high-velocity motion.
- **Ambient Particles**: `AmbientParticles` (`src/components/particles/AmbientParticles.tsx`) using deterministic `noise2D` drift.

## Performance & Aesthetic Guardrails

- Prefer SVG/CSS filters and `backdrop-filter` sparingly; avoid large dynamic SVG `<feGaussianBlur>` over full-screen 4K canvases (use CSS radial gradients or blurred small layers instead).
- Every glow, grain, or particle layer must support the focal message rather than competing with text.

## Verification Checklist

- [ ] SVG paths passed to `interpolatePath` are valid closed/open paths.
- [ ] Motion trails fade cleanly to zero opacity when the object settles.
- [ ] Text remains sharp and readable over all atmospheric effects.
