---
name: audio-sound-design
description: >-
  Integrates background music, sound effects, voice-over timing, beat alignment,
  volume envelopes, fades, and FFmpeg audio mixing/normalization in Remotion.
---

# Audio & Sound Design

Use sound to elevate pacing, punctuate transitions, and deepen emotional impact.

## Capabilities

- Integrate audio via Remotion's `<Audio src={staticFile('audio/...')} />` with frame-accurate `volume={(f) => ...}` fade envelopes.
- Sync key visual reveals or transitions to audio beats without making every single element bounce mechanically on every beat.
- Synthesize or process WAV/MP3/AAC stems using FFmpeg (`loudnorm`, `afade`, `amix`) via `scripts/audio/`.

## Guidelines

1. **Audio Headroom**: Keep music beds subtle (`-16dB` to `-12dB`, or `volume` ~`0.25–0.45`) when paired with voice-over so dialogue stays crisp.
2. **Clean Fades**: Always apply smooth fade-in (10–20 frames) and fade-out (20–45 frames) at composition boundaries to prevent clicks or abrupt cuts.
3. **Zero Clipping**: Verify peak levels and AAC/MP3 encoding integrity during QA.

## Verification Checklist

- [ ] Audio assets placed in `public/audio/` and loaded via `staticFile()`.
- [ ] Smooth fade-in and fade-out applied.
- [ ] Rendered video contains a valid audio stream verified by `ffprobe`.
