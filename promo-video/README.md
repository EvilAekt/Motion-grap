# MAGKOM 60-Second Product Showcase (`promo-video`)

Editable Remotion v4 motion graphics project for **MAGKOM (Sistem Informasi Manajemen dan Tata Kelola Magang Kominfo — Dinas Komunikasi dan Informatika Kabupaten Sleman)**.

## Deliverables

- Final Video: `MAGKOM_Product_Showcase_60s.mp4` (`1920x1080`, `16:9`, `30 FPS`, `60.00s`, H.264 + stereo AAC)
- Remotion Composition: `src/compositions/MagkomShowcase60s.tsx` (registered as `MAGKOM-ProductShowcase-60s` in `src/Root.tsx`)
- Centralized MAGKOM Theme: `src/config/magkom-theme.ts`
- Real MAGKOM Assets:
  - Official Branding: `public/magkom/branding/` (`logo-magkom.png`, `logo-sleman.png`, `logo-kominfo.svg`)
  - Captured Real UI Screens: `public/magkom/screens/` (`01`–`12` captured directly from local MAGKOM Laravel 10 + Vite app)
  - Instrumental Electronic Soundtrack: `public/magkom/audio/magkom-soundtrack-60s.wav`

## Commands (Windows PowerShell)

> Use `npm.cmd` and `npx.cmd` in PowerShell.

```powershell
# TypeScript validation
npm.cmd run typecheck

# Open live Remotion Studio preview
npm.cmd run studio

# Re-generate 60s instrumental soundtrack + scene transition chimes
node promo-video/scripts/generate-magkom-audio.mjs

# Re-render full 60-second H.264 MP4 master
npm.cmd run render:magkom

# Run automated FFprobe + black-frame + PNG extraction QA
npm.cmd run qa:video -- MAGKOM_Product_Showcase_60s.mp4
```

## Storyboard Reference

See [STORYBOARD.md](./STORYBOARD.md) for the complete 9-scene timing map, visual transitions, and real UI source mapping.
