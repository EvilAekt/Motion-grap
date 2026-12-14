---
name: storyboard-scene-planning
description: >-
  Breaks creative briefs into frame-accurate scenes, shot lists, camera framing,
  transition bridges, and timing maps. Use during Phase 3 (Storyboard) before
  building Remotion compositions.
---

# Storyboard & Scene Planning

Convert visual direction into a frame-accurate timeline architecture where every scene has a clear storytelling purpose.

## Responsibilities

- Partition total runtime into purposeful scenes with exact frame counts.
- Calculate net composition duration when using overlapping `<TransitionSeries>` transitions.
- Specify camera framing, focal hierarchy, entry/exit continuity, and audio cue per scene.

## Timeline Math Rule (Remotion `TransitionSeries`)

When two scenes overlap via `<TransitionSeries.Transition>`:
$$\text{TotalFrames} = \sum \text{SceneDurations} - \sum \text{TransitionDurations}$$
Always compute `totalFrames` programmatically in composition constants so `Root.tsx` matches `TransitionSeries` to the exact frame.

## Scene Breakdown Template

For each scene, define:
1. **ID & Frame Window**: e.g., `Scene 02 — Proof Metrics (frames 90..210, 4.0s @ 30fps)`.
2. **Visual Objective**: What single idea must the viewer grasp?
3. **Focal Hierarchy**: Primary element (f+0) -> Supporting element (f+8) -> Ambient depth.
4. **Camera Framing**: Wide / Medium / Close push-in / Pan direction.
5. **Continuity Bridge**: How the exit motion feeds the next scene's entry.

## Constraints

- Never add scenes that merely move shapes without advancing the brief's message.
- Keep hold durations long enough for reading: minimum ~12 frames per short word, ~45–60 frames for a full headline + subtitle.

## Verification Checklist

- [ ] Every scene has a single clear objective.
- [ ] Sum of scene durations minus transition overlaps equals composition `durationInFrames`.
- [ ] Adjacent scenes share a deliberate continuity bridge.
