import React from 'react';
import { useCurrentFrame } from 'remotion';
import { EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate, formatMetric } from '../../animations/motion-utils';

export interface AnimatedCounterProps {
  readonly value: number;
  readonly startFrame?: number;
  readonly durationFrames?: number;
  readonly decimals?: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly style?: React.CSSProperties;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  startFrame = 0,
  durationFrames = 42,
  decimals = 0,
  prefix = '',
  suffix = '',
  style,
}) => {
  const frame = useCurrentFrame();
  const current = clampInterpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, value],
    EASE_OUT_EXPO
  );

  return (
    <span
      style={{
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      {formatMetric(current, decimals, prefix, suffix)}
    </span>
  );
};
