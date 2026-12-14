import { spring, type SpringConfig } from 'remotion';

export const SPRING_SNAPPY: Partial<SpringConfig> = {
  damping: 20,
  stiffness: 220,
  mass: 0.75,
};

export const SPRING_SMOOTH: Partial<SpringConfig> = {
  damping: 200,
  stiffness: 120,
  mass: 1,
};

export const SPRING_BOUNCY: Partial<SpringConfig> = {
  damping: 10,
  stiffness: 180,
  mass: 0.9,
};

export const SPRING_HEAVY: Partial<SpringConfig> = {
  damping: 26,
  stiffness: 95,
  mass: 1.6,
};

export const SPRING_OVERSHOOT: Partial<SpringConfig> = {
  damping: 13,
  stiffness: 210,
  mass: 0.85,
};

export interface AnimateSpringParams {
  readonly frame: number;
  readonly fps: number;
  readonly delay?: number;
  readonly config?: Partial<SpringConfig>;
  readonly durationInFrames?: number;
}

/**
 * Computes a deterministic spring value between 0 and 1 (or slightly >1 on overshoot)
 * starting at `delay` frames.
 */
export const animateSpring = ({
  frame,
  fps,
  delay = 0,
  config = SPRING_SNAPPY,
  durationInFrames,
}: AnimateSpringParams): number => {
  return spring({
    frame: frame - delay,
    fps,
    config,
    durationInFrames,
  });
};
