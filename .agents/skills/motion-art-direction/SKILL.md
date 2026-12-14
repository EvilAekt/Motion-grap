---
name: motion-art-direction
description: >-
  Defines visual direction, mood, color palettes, typography pairings, composition
  rules, and pacing identity for motion graphics projects. Use during Phase 2
  (Creative Direction) before storyboarding or coding.
---

# Motion Art Direction

Translate creative briefs into cohesive visual systems tailored to genre and audience.

## Responsibilities

- Distinguish visual languages across genres: Corporate, Cinematic, Minimalist, Editorial, Futuristic, Playful, Documentary, and Experimental.
- Select accessible, high-contrast color palettes (background, surface, text, primary accent, secondary accent).
- Define typography pairing (Display, Body, Mono) and scale ratios.
- Establish pacing profile and spatial layout grid.

## Genre Direction Matrix

| Style | Palette Character | Typography | Motion Language | Pacing |
| :--- | :--- | :--- | :--- | :--- |
| **Corporate** | Slate/navy + crisp cyan/blue | Clean geometric sans (`Inter`, `Space Grotesk`) | Snappy exponential ease, structured reveals | Crisp, confident |
| **Cinematic** | Deep obsidian + warm amber/teal | High-contrast display + tracked uppercase | Slow camera drift, gentle settles | Deliberate, atmospheric |
| **Minimalist** | Off-white/charcoal + single accent | Tight grotesk with generous whitespace | Masked wipes, precision micro-staggers | Calm, surgical |
| **Editorial** | Warm paper/ink + bold vermilion | Expressive display + mono captions | Split-text cuts, rule-line reveals | Rhythmic, punchy |
| **Futuristic** | Void black + electric neon + glass | Tech grotesk + `JetBrains Mono` | Spring overshoot, trails, morphs | Energetic, kinetic |
| **Playful** | Saturated brights + soft neutrals | Rounded/bold display | Tactile bounce springs, squash & stretch | Fast, lively |

## Workflow

1. Identify target genre and platform viewing context (mobile muted vs. desktop widescreen).
2. Lock a 5-token palette in `src/config/video-presets.ts` or composition props.
3. Establish a 3-tier typographic scale (Hero Display >= 72px, Section >= 40px, Meta >= 20px at 1080p).
4. Define 1–2 signature motion motifs (e.g., masked horizontal wipe + accent bar anchor).

## Constraints

- Never use unreadable low-contrast text on animated gradients.
- Never mix more than 2 font families + 1 monospace accent font in a single project.
- Keep safe margins (>= 96px horizontal on 1920x1080; >= 180px top/bottom on 1080x1920).

## Verification Checklist

- [ ] Genre style explicitly chosen and documented.
- [ ] Color contrast between primary text and backdrop verified.
- [ ] Typography hierarchy (Display / Sub / Meta) clearly separated.
