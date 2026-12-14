import { Easing } from 'remotion';

/** Fast deceleration curve ideal for confident UI and typographic entrances. */
export const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/** Symmetric acceleration/deceleration curve for camera pans and wipes. */
export const EASE_IN_OUT_QUART = Easing.bezier(0.76, 0, 0.24, 1);

/** Slight overshoot curve for playful or energetic reveals. */
export const EASE_OUT_BACK = Easing.bezier(0.34, 1.56, 0.64, 1);

/** Crisp corporate snap curve with clean arrival. */
export const EASE_SNAPPY = Easing.bezier(0.2, 0.9, 0.25, 1);

/** Deliberate, heavy cinematic curve for slow camera push-ins. */
export const EASE_CINEMATIC = Easing.bezier(0.45, 0.05, 0.25, 1);

/** Slight dip before accelerating forward (anticipation feel). */
export const EASE_ANTICIPATE = Easing.bezier(0.36, -0.35, 0.65, 1);
