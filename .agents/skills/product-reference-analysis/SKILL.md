---
name: product-reference-analysis
description: >-
  Reverse-engineers user-supplied reference videos into scene-by-scene shot lists,
  camera/UI motion breakdowns, visual system tokens, and Remotion implementation
  plans. Activate whenever the user provides a reference video or asks to match a
  benchmark commercial's pacing and feel. Do NOT activate when no reference video or
  visual benchmark is supplied.
---

# Product Reference Analysis

Decode reference product videos into actionable, original Remotion architectures without copying third-party brand identities.

## 14-Point Reverse-Engineering Checklist

For every reference video inspected, document:
1. Visual style & mood
2. Color palette (BG, surface, text, accents)
3. Typography hierarchy & weight contrast
4. Background treatment (mesh, grid, grain, vignette)
5. Spatial composition & aspect ratio
6. Animation curves & spring character
7. Camera movements (push, pull, pan, tilt)
8. UI animation style (screenshot vs. interactive mockups)
9. Transition techniques (morph, mask, wipe, camera bridge)
10. Scene durations & beat count
11. Motion pacing & hold windows
12. Sound design & SFX cues
13. Brand lockup & closing CTA pattern
14. Key continuity bridges between scenes

## Reference-Based Production Mode

Follow the 8-phase workflow in [reference-production-mode.md](./references/reference-production-mode.md) whenever executing a reference-inspired build.

## Strict Accuracy & Originality Rules

- Never invent or guess details that cannot be observed in the reference frames. Mark unobservable details as "not visible / assumed".
- Adopt the reference's **motion grammar and structural rhythm**, never its brand name, logo, or proprietary copy.

## Verification Checklist

- [ ] Scene-by-scene breakdown covers purpose, duration, camera, UI motion, and transitions.
- [ ] Visual system tokens mapped cleanly into a new `ProductTheme` for the user's brand.
