import { interpolate } from 'remotion';

/**
 * Clamped linear or eased interpolation helper to prevent runaway out-of-range values.
 */
export const clampInterpolate = (
  input: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  easing?: (t: number) => number
): number => {
  return interpolate(input, inputRange, outputRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
};

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

/**
 * Computes a quadratic Bezier arc point so moving elements travel naturally along curves.
 */
export const arcPosition = (
  progress: number,
  start: Point2D,
  control: Point2D,
  end: Point2D
): Point2D => {
  const t = Math.max(0, Math.min(1, progress));
  const oneMinusT = 1 - t;
  return {
    x: oneMinusT * oneMinusT * start.x + 2 * oneMinusT * t * control.x + t * t * end.x,
    y: oneMinusT * oneMinusT * start.y + 2 * oneMinusT * t * control.y + t * t * end.y,
  };
};

/**
 * Produces a brief reverse anticipation dip before moving forward to target.
 */
export const anticipationOffset = (
  frame: number,
  startFrame: number,
  anticipationFrames = 6,
  dipAmount = -12
): number => {
  if (frame < startFrame || frame > startFrame + anticipationFrames) {
    return 0;
  }
  const half = anticipationFrames / 2;
  if (frame <= startFrame + half) {
    return clampInterpolate(frame, [startFrame, startFrame + half], [0, dipAmount]);
  }
  return clampInterpolate(
    frame,
    [startFrame + half, startFrame + anticipationFrames],
    [dipAmount, 0]
  );
};

/**
 * Computes depth-scaled parallax offset from camera pan coordinates.
 */
export const parallaxOffset = (cameraPan: number, depthFactor: number): number => {
  return cameraPan * depthFactor;
};

/**
 * Formats animated numeric metrics with consistent locale grouping and decimal precision.
 */
export const formatMetric = (
  value: number,
  decimals = 0,
  prefix = '',
  suffix = ''
): string => {
  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${prefix}${formatted}${suffix}`;
};
