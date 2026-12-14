import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';
import { EASE_CINEMATIC } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';

export interface CameraRigProps {
  readonly children: React.ReactNode;
  readonly zoomFrom?: number;
  readonly zoomTo?: number;
  readonly panXFrom?: number;
  readonly panXTo?: number;
  readonly panYFrom?: number;
  readonly panYTo?: number;
  readonly rotateFromDeg?: number;
  readonly rotateToDeg?: number;
  readonly driftAmplitude?: number;
  readonly driftSpeed?: number;
  readonly durationFrames?: number;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  zoomFrom = 1,
  zoomTo = 1.06,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  rotateFromDeg = 0,
  rotateToDeg = 0,
  driftAmplitude = 4,
  driftSpeed = 0.015,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const endFrame = durationFrames ?? durationInFrames;

  const zoom = clampInterpolate(frame, [0, endFrame], [zoomFrom, zoomTo], EASE_CINEMATIC);
  const panX = clampInterpolate(frame, [0, endFrame], [panXFrom, panXTo], EASE_CINEMATIC);
  const panY = clampInterpolate(frame, [0, endFrame], [panYFrom, panYTo], EASE_CINEMATIC);
  const rot = clampInterpolate(
    frame,
    [0, endFrame],
    [rotateFromDeg, rotateToDeg],
    EASE_CINEMATIC
  );

  const driftX = noise2D('cam-drift-x', frame * driftSpeed, 0) * driftAmplitude;
  const driftY = noise2D('cam-drift-y', 0, frame * driftSpeed) * driftAmplitude;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${panX + driftX}px, ${panY + driftY}px, 0) scale(${zoom}) rotate(${rot}deg)`,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export interface ParallaxLayerProps {
  readonly children: React.ReactNode;
  readonly depth?: number;
  readonly basePanX?: number;
  readonly basePanY?: number;
  readonly overscanScale?: number;
  readonly style?: React.CSSProperties;
}

/**
 * Depth-weighted parallax container.
 * depth < 1 moves slower (background), depth > 1 moves faster (foreground).
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  depth = 1,
  basePanX = 0,
  basePanY = 0,
  overscanScale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = clampInterpolate(frame, [0, durationInFrames], [-0.5, 0.5], EASE_CINEMATIC);
  const tx = progress * basePanX * depth;
  const ty = progress * basePanY * depth;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${overscanScale})`,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
