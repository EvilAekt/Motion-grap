import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { animateSpring } from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';
import type { ProductTheme } from '../../config/product-theme';

export interface PerspectivePanelProps {
  readonly theme: ProductTheme;
  readonly children: React.ReactNode;
  readonly delay?: number;
  readonly perspective?: number;
  readonly rotateXFrom?: number;
  readonly rotateXTo?: number;
  readonly rotateYFrom?: number;
  readonly rotateYTo?: number;
  readonly translateYFrom?: number;
  readonly translateYTo?: number;
  readonly scaleFrom?: number;
  readonly scaleTo?: number;
  readonly floatAmplitude?: number;
  readonly style?: React.CSSProperties;
}

export const PerspectivePanel: React.FC<PerspectivePanelProps> = ({
  theme,
  children,
  delay = 0,
  perspective,
  rotateXFrom = 10,
  rotateXTo = 2,
  rotateYFrom = -12,
  rotateYTo = -3,
  translateYFrom = 64,
  translateYTo = 0,
  scaleFrom = 0.92,
  scaleTo = 1,
  floatAmplitude = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = animateSpring({
    frame,
    fps,
    delay,
    config: theme.animation.spring.smooth,
  });

  const rx = clampInterpolate(progress, [0, 1], [rotateXFrom, rotateXTo]);
  const ry = clampInterpolate(progress, [0, 1], [rotateYFrom, rotateYTo]);
  const ty = clampInterpolate(progress, [0, 1], [translateYFrom, translateYTo]);
  const sc = clampInterpolate(progress, [0, 1], [scaleFrom, scaleTo]);
  const opacity = clampInterpolate(progress, [0, 0.35], [0, 1]);
  const idleFloatY = Math.sin((frame - delay) * 0.05) * floatAmplitude * progress;

  return (
    <div
      style={{
        perspective: perspective ?? theme.camera.defaultPerspective,
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      <div
        style={{
          transform: `translate3d(0, ${ty + idleFloatY}px, 0) scale(${sc}) rotateX(${rx}deg) rotateY(${ry}deg)`,
          transformOrigin: 'center center',
          opacity,
        }}
      >
        {children}
      </div>
    </div>
  );
};
