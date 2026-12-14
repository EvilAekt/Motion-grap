---
name: product-video-qa
description: >-
  Validates product videos across storytelling clarity, UI accuracy, readability in
  motion, color/typography consistency, audio sync/loudness, FFprobe stream integrity,
  and black-frame detection. Use before final delivery or whenever reviewing a preview
  build. Do NOT activate during initial creative brief discovery.
---

# Product Video Quality Assurance

Ensure every product video passes both commercial communication standards and technical broadcast verification before delivery.

## 5-Pillar Product QA Protocol

1. **Storytelling & Product Accuracy**:
   - Message reads cleanly in the first 3 seconds.
   - Product UI matches verified screenshots/copy with zero fabricated features or stats.
2. **UI Readability & Motion Polish**:
   - Dashboard numbers, button labels, and cards remain sharp during `PerspectivePanel` tilts and `CameraRig` moves.
   - Cursor movements follow eased arcs with clear hover/click/result feedback.
3. **Visual & Brand Consistency**:
   - Colors, typography, shadows, and glow match `ProductTheme` tokens across every scene.
   - Zero overlapping labels, clipped descenders, or unintended dark-on-dark contrast.
4. **Audio Sync & Levels**:
   - Audio stream verified (`48000 Hz` stereo), smooth fade-in/out, zero clipping.
5. **Technical Stream & Frame Verification**:
   - Run preview stills (`npx.cmd remotion still`) during iteration—never jump straight to full final export before preview passes.
   - After rendering preview/final MP4, run `npm.cmd run qa:video -- <video.mp4>` and inspect extracted PNGs with `read_file`.

## Verification Checklist

- [ ] Preview stills or Studio inspected before full render.
- [ ] `npm.cmd run typecheck` exits 0.
- [ ] `npm.cmd run qa:video` reports expected resolution, FPS, audio stream, and `0` unexpected black frames.
- [ ] Extracted QA frames visually verified via `read_file`.
