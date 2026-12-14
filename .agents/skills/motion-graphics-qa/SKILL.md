---
name: motion-graphics-qa
description: >-
  Performs rigorous pre-delivery verification on rendered videos using FFprobe
  metadata checks, FFmpeg black-frame detection, and multi-frame visual inspection
  of typography, timing, transitions, and audio sync.
---

# Motion Graphics Quality Assurance

Never mark a video complete solely because `remotion render` exited 0. Verify both technical integrity and visual craft.

## Mandatory QA Checklist

1. **Technical Stream Verification (`ffprobe`)**:
   - Exact resolution (`width` x `height`), `avg_frame_rate` / `r_frame_rate`, `codec_name`, `pix_fmt` (`yuv420p` for broad compatibility), and expected `duration`.
   - Audio stream present (if composition includes audio), valid sample rate (`44100` or `48000` Hz), no clipping.
2. **Anomaly Detection (`ffmpeg blackdetect`)**:
   - Confirm zero unintended full-black frames caused by broken transitions, missing assets, or unmounted frames.
3. **Visual Frame Inspection (`read_file`)**:
   - Extract frames from start (~10%), middle (~50%), and end (~85%) via `npm.cmd run qa:video -- <path/to/video.mp4>`.
   - Open extracted PNGs with `read_file` and verify: readable typography, balanced margins, zero clipped text, crisp contrast, and cohesive color grading.

## Running Automated QA

```powershell
npm.cmd run qa:video -- out/demo05-advanced-showcase.mp4
```

## Verification Checklist

- [ ] `qa:video` exits 0 with expected dimensions, FPS, codec, and duration.
- [ ] Zero unexpected black-frame intervals reported.
- [ ] At least 3 extracted frames visually inspected and approved.
