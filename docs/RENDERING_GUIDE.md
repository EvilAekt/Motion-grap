# Rendering & FFmpeg Post-Processing Guide

## Available Composition Formats (`src/config/video-presets.ts`)

| Preset Key | Resolution | FPS | Use Case |
| :--- | :--- | :--- | :--- |
| `hd1080p30` | 1920 × 1080 | 30 | Standard YouTube / Web / Presentations |
| `hd1080p60` | 1920 × 1080 | 60 | High-fluidity UI & product showcases |
| `uhd4k30` | 3840 × 2160 | 30 | Broadcast / 4K Master |
| `vertical1080x1920` | 1080 × 1920 | 30 | Reels / Shorts / TikTok |
| `square1080x1080` | 1080 × 1080 | 30 | LinkedIn / Feed Square |
| `cinema24fps` | 1920 × 1080 | 24 | Film-cadence storytelling |
| `pal25fps` | 1920 × 1080 | 25 | PAL Broadcast |

## Multi-Format Export Presets (`scripts/render/render-preset.mjs`)

Run:
```powershell
npm.cmd run render:preset -- <CompositionId> <preset> [outputPath]
```

Supported `<preset>` values:
- `h264`: MP4 H.264 (`libx264`, CRF 18, `yuv420p`, AAC 192k, `+faststart`)
- `h265`: MP4 HEVC (`libx265`, CRF 22, `hvc1`, AAC 192k)
- `webm`: WebM VP9 (`libvpx-vp9`, CRF 28, Opus 160k)
- `mov`: Apple ProRes 422 HQ (`prores_ks`, profile 3, `yuv422p10le`, PCM audio)
- `wav` / `mp3` / `aac`: Audio-only stem exports

## Automated Video QA (`scripts/validation/qa-video.mjs`)

```powershell
npm.cmd run qa:video -- out/demo05-advanced-showcase.mp4
```

Checks stream codecs, resolution, FPS, duration, `blackdetect` intervals, and extracts 3 inspection PNGs (`start`, `middle`, `end`) into `out/qa-frames/`.
