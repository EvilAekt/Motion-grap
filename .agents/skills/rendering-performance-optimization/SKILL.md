---
name: rendering-performance-optimization
description: >-
  Configures Remotion and FFmpeg rendering pipelines for 1080p, 4K, Vertical,
  Square, and 24/25/30/60 FPS outputs, optimizing codecs, memory usage, and
  multi-format post-processing.
---

# Rendering & Performance Optimization

Deliver crisp, reliable renders across aspect ratios and codecs without memory exhaustion or bottlenecked encoding.

## Supported Workspace Presets

Defined in `src/config/video-presets.ts` and `scripts/render/render-preset.mjs`:
- **Resolutions**: `1920x1080` (Full HD), `3840x2160` (4K UHD), `1080x1920` (Vertical 9:16), `1080x1080` (Square 1:1).
- **Frame Rates**: `24`, `25`, `30`, `60` FPS.
- **Output Formats**: MP4 H.264 (`libx264`), MP4 H.265/HEVC (`libx265`), WebM (`libvpx-vp9`), MOV (`prores_ks`), plus audio-only WAV, MP3, AAC.

## Workflow & Optimization Rules

1. **Preview Stills First**: Render 2–3 representative frames with `npx.cmd remotion still` before committing to a full render.
2. **Image Format**: Default `Config.setVideoImageFormat('jpeg')` in `remotion.config.ts` for fast encoding; switch to `'png'` (`--image-format=png`) only when rendering alpha-transparent overlays (`prores` / `webm`).
3. **Concurrency & Memory**: On 16 GB RAM / 6-core hosts, keep default or `--concurrency=4` for heavy 4K scenes to prevent Chromium OOM crashes.

## Commands

- Preset render: `npm.cmd run render:preset -- <CompositionId> <preset:h264|h265|webm|mov|wav|mp3|aac> [outFile]`
- Direct still: `npx.cmd remotion still src/index.ts <CompositionId> out/stills/frame.png --frame=90`

## Verification Checklist

- [ ] Output preset matches delivery platform requirements.
- [ ] FFmpeg post-processing preserves exact FPS and aspect ratio.
- [ ] No memory errors or Chromium timeouts during render.
