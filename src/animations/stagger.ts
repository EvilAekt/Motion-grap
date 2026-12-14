import type { SpringConfig } from 'remotion';
import { animateSpring, SPRING_SNAPPY } from './spring';

export type StaggerMode = 'forward' | 'reverse' | 'center' | 'edges';

/**
 * Calculates per-item stagger delay in frames according to choreography direction.
 */
export const getStaggerDelay = (
  index: number,
  total: number,
  stepFrames = 4,
  mode: StaggerMode = 'forward',
  baseDelay = 0
): number => {
  if (total <= 1) {
    return baseDelay;
  }

  let orderIndex = index;
  const center = (total - 1) / 2;

  switch (mode) {
    case 'reverse':
      orderIndex = total - 1 - index;
      break;
    case 'center':
      orderIndex = Math.abs(index - center);
      break;
    case 'edges':
      orderIndex = Math.max(0, center - Math.abs(index - center));
      break;
    case 'forward':
    default:
      orderIndex = index;
      break;
  }

  return Math.round(baseDelay + orderIndex * stepFrames);
};

export interface StaggerSpringParams {
  readonly frame: number;
  readonly fps: number;
  readonly index: number;
  readonly total: number;
  readonly stepFrames?: number;
  readonly mode?: StaggerMode;
  readonly baseDelay?: number;
  readonly config?: Partial<SpringConfig>;
}

/**
 * Convenience wrapper returning a staggered spring progress value for sibling elements.
 */
export const getStaggerSpring = ({
  frame,
  fps,
  index,
  total,
  stepFrames = 4,
  mode = 'forward',
  baseDelay = 0,
  config = SPRING_SNAPPY,
}: StaggerSpringParams): number => {
  const delay = getStaggerDelay(index, total, stepFrames, mode, baseDelay);
  return animateSpring({ frame, fps, delay, config });
};
